export {};

const motionNodes = document.querySelectorAll<HTMLElement>('[data-report-motion]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || typeof IntersectionObserver !== 'function') {
  motionNodes.forEach((node) => {
    node.dataset.motionState = 'entered';
  });
} else {
  motionNodes.forEach((node) => {
    node.dataset.motionState = 'pending';
  });

  const motionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target as HTMLElement;
        node.dataset.motionState = 'entered';
        motionObserver.unobserve(node);
      });
    },
    { threshold: 0.12 },
  );

  motionNodes.forEach((node) => motionObserver.observe(node));
}

document.querySelectorAll<HTMLElement>('[data-interactive-chart]').forEach((chart) => {
  const bars = [...chart.querySelectorAll<HTMLButtonElement>('[data-chart-bar]')];
  const clearSelection = () => {
    chart.removeAttribute('data-has-selection');
    bars.forEach((bar) => {
      bar.dataset.selected = 'false';
      bar.setAttribute('aria-pressed', 'false');
    });
  };

  bars.forEach((bar) => {
    bar.addEventListener('click', (event) => {
      event.stopPropagation();
      const wasSelected = bar.dataset.selected === 'true';
      bars.forEach((item) => {
        const isSelected = item === bar && !wasSelected;
        item.dataset.selected = String(isSelected);
        item.setAttribute('aria-pressed', String(isSelected));
      });

      if (wasSelected) chart.removeAttribute('data-has-selection');
      else chart.dataset.hasSelection = 'true';
    });
  });

  chart.addEventListener('click', clearSelection);
});

interface TrajectoryRecord {
  year: number;
  x: number;
  gapText?: string;
  metrics: {
    label: string;
    value: string;
    index: string;
    deltaText: string;
    gapPts: string;
    isDeepLoss: boolean;
    trackPos: number;
    position: number;
  }[];
}

document.querySelectorAll<HTMLElement>('[data-chanel-trajectory]').forEach((chart) => {
  const records = JSON.parse(chart.dataset.records || '[]') as TrajectoryRecord[];
  const isFinance = chart.dataset.kind === 'finance';
  const years = [...chart.querySelectorAll<HTMLButtonElement>('[data-trajectory-year]')];
  const guide = chart.querySelector<SVGLineElement>('[data-trajectory-guide]');
  const gapLabel = chart.querySelector<SVGTextElement>('[data-slope-gap-label]');
  const plot = chart.querySelector<SVGSVGElement | HTMLElement>('[data-trajectory-plot]');
  let activeYear = records.length - 1;

  const activate = (index: number) => {
    if (index === activeYear) return;
    const row = records[index];
    if (!row) return;
    activeYear = index;
    years.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));

    const label = chart.querySelector('[data-trajectory-label]');
    if (label) {
      label.textContent = (isFinance ? 'FY' : '') + row.year;
    }

    chart.querySelectorAll<HTMLElement>('[data-kpi-year]').forEach((barBtn) => {
      barBtn.dataset.active = String(Number(barBtn.dataset.kpiYear) === index);
    });

    if (!isFinance && guide && row.metrics.length >= 2) {
      guide.setAttribute('x1', String(row.x));
      guide.setAttribute('x2', String(row.x));
      guide.setAttribute('y1', String(row.metrics[0].position + 7));
      guide.setAttribute('y2', String(row.metrics[row.metrics.length - 1].position - 7));
      if (gapLabel) {
        gapLabel.textContent = row.gapText ?? '';
        gapLabel.setAttribute('x', String(row.x - 10));
        gapLabel.setAttribute(
          'y',
          String((row.metrics[0].position + row.metrics[row.metrics.length - 1].position) / 2 + 4),
        );
      }
    }

    row.metrics.forEach((metric, i) => {
      const value = chart.querySelector(`[data-trajectory-value="${i}"]`);
      const indexValue = chart.querySelector(`[data-trajectory-index="${i}"]`);
      const deltaBadge = chart.querySelector<HTMLElement>(`[data-trajectory-delta="${i}"]`);
      if (value) value.textContent = metric.value;
      if (indexValue) indexValue.textContent = metric.index;
      if (deltaBadge) {
        deltaBadge.textContent = metric.deltaText;
        deltaBadge.classList.toggle('is-negative', metric.isDeepLoss);
      }

      if (isFinance) {
        const track = chart.querySelector<HTMLElement>(`[data-trajectory-line="${i}"]`);
        track?.style.setProperty('--level', metric.trackPos + '%');
        const end = track?.querySelector('[data-track-end]');
        if (end) end.textContent = metric.index + ' · ' + metric.gapPts;
      } else {
        const point = chart.querySelector(`[data-trajectory-focus="${i}"]`);
        point?.setAttribute('cx', String(row.x));
        point?.setAttribute('cy', String(metric.position));
      }
    });
  };

  let selectedYear = records.length - 1;
  let hoverTimer: ReturnType<typeof setTimeout> | null = null;
  const clearHover = () => {
    if (hoverTimer !== null) {
      clearTimeout(hoverTimer);
      hoverTimer = null;
    }
  };
  years.forEach((button, i) =>
    button.addEventListener('click', () => {
      clearHover();
      selectedYear = i;
      activate(i);
    }),
  );

  // Clicking mini-bars inside KPI cards also selects the year cleanly
  chart.querySelectorAll<HTMLButtonElement>('[data-kpi-year]').forEach((barBtn) => {
    const idx = Number(barBtn.dataset.kpiYear);
    barBtn.addEventListener('click', () => {
      clearHover();
      selectedYear = idx;
      activate(idx);
    });
  });

  // Only the pricing plot has time on its horizontal axis. In the recovery
  // chart a horizontal position represents a percentage, so preview on year
  // buttons instead. Touch scrolling must never select a different year.
  chart.querySelectorAll<SVGElement | HTMLButtonElement>('[data-trajectory-observation]').forEach((zone) => {
    const idx = Number(zone.dataset.trajectoryObservation);
    zone.addEventListener('pointerenter', (event) => {
      if (!(event instanceof PointerEvent) || event.pointerType !== 'mouse') return;
      clearHover();
      hoverTimer = setTimeout(() => {
        hoverTimer = null;
        activate(idx);
      }, 60);
    });
    if (isFinance) return;
    zone.addEventListener('click', () => {
      clearHover();
      selectedYear = idx;
      activate(selectedYear);
    });
  });

  plot?.addEventListener('pointerleave', (event) => {
    if (!(event instanceof PointerEvent) || event.pointerType !== 'mouse') return;
    clearHover();
    const rect = plot.getBoundingClientRect();
    const stillInside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!stillInside) activate(selectedYear);
  });
});

const supportsUntilFound = 'onbeforematch' in HTMLElement.prototype;

document.querySelectorAll<HTMLElement>('[data-chanel-recovery]').forEach((chart) => {
  let group = 'region';
  let period = '2';
  const readout = chart.querySelector('[data-recovery-readout]');

  const applyPanelState = (animate = false) => {
    const activeKey = `${group}-${period}`;
    chart.querySelectorAll<HTMLElement>('[data-recovery-panel]').forEach((panel) => {
      const isVisible = panel.dataset.recoveryPanel === activeKey;
      if (isVisible) {
        panel.removeAttribute('hidden');
        const first = panel.querySelector<HTMLButtonElement>('[data-recovery-row]');
        if (readout) readout.textContent = first?.dataset.readout || '';
        if (animate && !reduceMotion) {
          panel.getAnimations().forEach((a) => a.cancel());
          panel.animate([{ opacity: 0.45 }, { opacity: 1 }], {
            duration: 180,
            easing: 'cubic-bezier(0.22, 0.8, 0.2, 1)',
          });
        }
      } else if (supportsUntilFound) {
        panel.setAttribute('hidden', 'until-found');
      } else {
        panel.hidden = true;
      }
    });
    chart
      .querySelectorAll<HTMLButtonElement>('[data-recovery-group]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.recoveryGroup === group)));
    chart
      .querySelectorAll<HTMLButtonElement>('[data-recovery-period]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.recoveryPeriod === period)));
    chart
      .querySelectorAll<HTMLButtonElement>('[data-recovery-row]')
      .forEach((b) => b.setAttribute('aria-pressed', 'false'));
  };

  applyPanelState(false);

  chart.querySelectorAll<HTMLButtonElement>('[data-recovery-group]').forEach((b) =>
    b.addEventListener('click', () => {
      group = b.dataset.recoveryGroup || 'region';
      applyPanelState(true);
    }),
  );
  chart.querySelectorAll<HTMLButtonElement>('[data-recovery-period]').forEach((b) =>
    b.addEventListener('click', () => {
      period = b.dataset.recoveryPeriod || '2';
      applyPanelState(true);
    }),
  );
  chart.querySelectorAll<HTMLButtonElement>('[data-recovery-row]').forEach((b) =>
    b.addEventListener('click', () => {
      chart
        .querySelectorAll<HTMLButtonElement>('[data-recovery-row]')
        .forEach((row) => row.setAttribute('aria-pressed', String(row === b)));
      if (readout) readout.textContent = b.dataset.readout || '';
    }),
  );

  // Sync panel state if Find-in-Page matches hidden="until-found" content
  chart.addEventListener('beforematch', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const panel = target.closest<HTMLElement>('[data-recovery-panel]');
    const key = panel?.dataset.recoveryPanel;
    if (!key) return;
    const [nextGroup, nextPeriod] = key.split('-');
    if (nextGroup && nextPeriod) {
      group = nextGroup;
      period = nextPeriod;
      applyPanelState();
    }
  });
});

document.querySelectorAll<HTMLElement>('.chanel-bridge').forEach((chart) => {
  const all = chart.querySelector<HTMLButtonElement>('[data-bridge-all]');
  const buttons = [...chart.querySelectorAll<HTMLButtonElement>('[data-bridge-step]')];
  const steps = [...chart.querySelectorAll<SVGGElement>('.chanel-bridge__step')];
  const readout = chart.querySelector('[data-bridge-readout]');
  const initialReadout = readout?.textContent || '';

  const showAll = () => {
    all?.setAttribute('aria-pressed', 'true');
    buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    steps.forEach((step) => {
      step.dataset.muted = 'false';
      step.dataset.active = 'false';
    });
    if (readout) readout.textContent = initialReadout;
  };

  const selectStep = (index: number) => {
    all?.setAttribute('aria-pressed', 'false');
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
    steps.forEach((step, si) => {
      step.dataset.muted = String(index !== si);
      step.dataset.active = String(index === si);
    });
    if (readout) readout.textContent = buttons[index]?.dataset.readout || initialReadout;
  };

  all?.addEventListener('click', showAll);
  buttons.forEach((button, i) => button.addEventListener('click', () => selectStep(i)));

  // Direct SVG bar click & hover interaction synced with step buttons (debounced hover prevents rapid flicker)
  let lockedIndex: number | null = null;
  let bridgeHoverTimer: ReturnType<typeof setTimeout> | null = null;
  const clearBridgeHover = () => {
    if (bridgeHoverTimer !== null) {
      clearTimeout(bridgeHoverTimer);
      bridgeHoverTimer = null;
    }
  };
  const plotSvg = chart.querySelector<SVGSVGElement>('svg');
  steps.forEach((step, i) => {
    step.addEventListener('pointerenter', (event) => {
      if (lockedIndex !== null) return;
      if (event instanceof PointerEvent && event.pointerType !== 'mouse') return;
      clearBridgeHover();
      bridgeHoverTimer = setTimeout(() => {
        bridgeHoverTimer = null;
        if (lockedIndex === null) selectStep(i);
      }, 60);
    });
    step.addEventListener('click', () => {
      clearBridgeHover();
      if (lockedIndex === i) {
        lockedIndex = null;
        showAll();
      } else {
        lockedIndex = i;
        selectStep(i);
      }
    });
  });
  plotSvg?.addEventListener('pointerleave', () => {
    clearBridgeHover();
    if (lockedIndex === null) showAll();
  });

  all?.addEventListener('click', () => {
    clearBridgeHover();
    lockedIndex = null;
  });
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => {
      clearBridgeHover();
      lockedIndex = i;
    });
  });
});

// Competition by Price Band: brand column highlight filter
document.querySelectorAll<HTMLElement>('[data-band-browser]').forEach((browser) => {
  const filterButtons = [...browser.querySelectorAll<HTMLButtonElement>('[data-band-filter]')];
  const tables = [...browser.querySelectorAll<HTMLTableElement>('[data-band-table]')];

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.bandFilter ?? 'all';
      filterButtons.forEach((btn) =>
        btn.setAttribute('aria-pressed', String(btn === button)),
      );
      tables.forEach((table) => {
        if (selected === 'all') {
          table.removeAttribute('data-brand-focus');
        } else {
          table.dataset.brandFocus = selected;
        }
      });
    });
  });
});

// Enter once; content and exact data remain available without animation or JavaScript.
const revealNodes = document.querySelectorAll<HTMLElement>(
  '[data-chanel-reveal], .chanel-report .report-section > h2, .chanel-report .report-hero__main',
);
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motionPreference.matches && typeof IntersectionObserver === 'function') {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.chanelVisible = 'true';
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );
  revealNodes.forEach((node) => {
    node.dataset.chanelVisible = 'false';
    revealObserver.observe(node);
  });
  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    revealObserver.disconnect();
    revealNodes.forEach((node) => (node.dataset.chanelVisible = 'true'));
  });
}

// Selection adds an exact readout instead of only dimming the other marks.
document.querySelectorAll<HTMLElement>('.chanel-report [data-interactive-chart]').forEach((chart) => {
  const hint = document.documentElement.lang === 'zh-CN' ? '选择标记查看数据。' : 'Select a mark to inspect the observation.';
  const output = document.createElement('p');
  output.className = 'chanel-selection-readout';
  output.setAttribute('aria-live', 'polite');
  output.textContent = hint;
  chart.append(output);
  chart.querySelectorAll<HTMLButtonElement>('[data-chart-bar]').forEach((button) =>
    button.addEventListener('click', () => {
      output.textContent =
        button.dataset.selected === 'true'
          ? button.getAttribute('aria-label') || ''
          : hint;
    }),
  );
  chart.addEventListener('click', (event) => {
    if (!(event.target instanceof Element) || !event.target.closest('[data-chart-bar]')) {
      output.textContent = hint;
    }
  });
});
