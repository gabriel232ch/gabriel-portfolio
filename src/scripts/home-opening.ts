// The magnifier opens on the quoted price. Both products occupy their
// normal document positions, including with reduced motion and no script.
const opening = document.querySelector<HTMLElement>('.opening')!;
const intro = opening.querySelector<HTMLElement>('.intro')!;
const cover = intro.querySelector<HTMLElement>('.cover')!;
const copy = cover.querySelector<HTMLElement>('.intro-copy')!;
const plane = cover.querySelector<HTMLElement>('.flight')!;
const lens = cover.querySelector<HTMLElement>('.seek')!;
const product = opening.querySelector<HTMLElement>('#price-check')!;
const scene = product.querySelector<HTMLElement>('.price-stage')!;
const iris = scene.querySelector<HTMLElement>('.price-iris')!;
const paper = scene.querySelector<HTMLElement>('.price-paper')!;
const fee = paper.querySelector<HTMLElement>('[data-fee]')!;
const masthead = document.querySelector<HTMLElement>('.masthead')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function ease(t: number, start: number, end: number) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

let distance = 1, width = 1, height = 1;
let originX = 0, originY = 0, radius = 0, feeX = 0, feeY = 0;
let progress = 0, previousTime = 0, frame = 0;
let needsMeasure = true;
let journey: { start: number; from: number } | null = null;

function measure() {
  distance = Math.max(1, intro.offsetHeight);
  width = scene.offsetWidth;
  height = scene.offsetHeight;
  originX = lens.offsetLeft + lens.offsetWidth * .632;
  originY = lens.offsetTop + lens.offsetWidth * .357;
  radius = lens.offsetWidth * .318;
  // Read untransformed offsets so the quoted amount stays in the glass
  // even if a font, language or orientation change reflows the sheet.
  feeX = fee.offsetWidth / 2;
  feeY = fee.offsetHeight / 2;
  for (let node: HTMLElement | null = fee; node && node !== paper; node = node.offsetParent as HTMLElement | null) {
    feeX += node.offsetLeft;
    feeY += node.offsetTop;
  }
  opening.style.setProperty('--cover-height', distance + 'px');
}

function paint(t: number) {
  const leave = ease(t, .08, .35);
  const fly = ease(t, 0, .42);
  const travel = ease(t, .08, .44);
  const open = ease(t, .4, .91);
  intro.toggleAttribute('data-opening-active', t > 0 && t < .92);
  copy.style.opacity = (1 - leave).toFixed(4);
  copy.style.transform = leave === 0 ? '' : `translate3d(0,${(-leave * 9).toFixed(3)}%,0) scale(${(1 - leave * .05).toFixed(4)})`;
  cover.style.pointerEvents = t > .2 ? 'none' : '';
  plane.style.transform = fly === 0 ? '' : `translate3d(${(fly * 145).toFixed(2)}%,${(-fly * 77).toFixed(2)}%,0) rotate(${(-fly * 6).toFixed(3)}deg)`;
  plane.style.opacity = (1 - ease(t, .18, .4)).toFixed(4);

  const cx = originX + (width * .5 - originX) * travel;
  const cy = originY + (Math.min(distance, height) * .48 - originY) * travel;
  const size = 1 + 2.05 * travel;
  lens.style.transform = travel === 0 ? '' : `translate3d(${cx - originX}px,${cy - originY}px,0) scale(${size})`;
  lens.style.opacity = String(1 - ease(t, .385, .46));

  const reveal = ease(t, .315, .395);
  scene.style.pointerEvents = open === 1 ? '' : 'none';
  iris.style.opacity = String(reveal);
  if (reveal > 0 && open < 1) {
    const endRadius = Math.hypot(width / 2, Math.max(cy, height - cy));
    const r = radius * size * (1 - open) + endRadius * open;
    iris.style.clipPath = `circle(${r}px at ${cx}px ${cy}px)`;
    // Interpolate from a centered close-up to the natural layout. Using
    // the changing zoom for the starting offset would overshoot the sheet.
    const closeUp = 2.55;
    const zoom = 1 + (1 - open) * (closeUp - 1);
    const x = Math.min(0, Math.max(width * (1 - zoom), (cx - feeX * closeUp) * (1 - open)));
    const y = Math.min(0, Math.max(height * (1 - zoom), (cy - feeY * closeUp) * (1 - open)));
    paper.style.transform = `translate3d(${x}px,${y}px,0) scale(${zoom})`;
  } else {
    iris.style.clipPath = paper.style.transform = '';
  }
}

function render(now: number) {
  frame = 0;
  if (needsMeasure) measure();
  let y = window.scrollY;
  if (journey) {
    const elapsed = Math.max(0, now - journey.start) / 1050;
    const pct = ease(elapsed, 0, 1);
    y = journey.from + pct * (distance - journey.from);
    window.scrollTo({ top: y, behavior: 'instant' });
    if (elapsed >= 1) {
      journey = null;
      product.focus({preventScroll: true});
    } else {
      schedule();
    }
  }
  masthead.classList.toggle('compact', y > 16);
  const target = reduced.matches ? 1 : Math.max(0, Math.min(1, y / distance));
  if (!needsMeasure && target === progress) return;

  // Time-based damping works equally on 60 and 120 Hz displays without sluggish lag
  // or abrupt snapping near the end of sticky travel.
  const dt = Math.max(4, Math.min(24, now - previousTime));
  previousTime = now;
  if (needsMeasure || journey || target === 0 || target === 1 || Math.abs(target - progress) < .0004) {
    progress = target;
  } else {
    progress += (target - progress) * (1 - Math.exp(-dt / 40));
    schedule();
  }
  needsMeasure = false;
  if (reduced.matches) {
    intro.removeAttribute('data-opening-active');
    for (const layer of [cover, copy, plane, lens, iris, paper, scene]) {
      for (const name of ['transform', 'opacity', 'clip-path', 'pointer-events']) {
        layer.style.removeProperty(name);
      }
    }
  } else {
    paint(progress);
  }
}

function schedule() {
  if (!frame) {
    previousTime = performance.now();
    frame = requestAnimationFrame(render);
  }
}
function resize() {
  needsMeasure = true;
  schedule();
}
// The cover link plays the opening. Menu links, direct URLs and reduced
// motion retain native anchor navigation. Hand control back on any input.
const jump = cover.querySelector<HTMLAnchorElement>('.demo-link')!;
jump.addEventListener('click', event => {
  if (reduced.matches || event.defaultPrevented || event.button ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== jump.hash) history.pushState(null, '', jump.hash);
  journey = { start: performance.now(), from: window.scrollY };
  schedule();
});
function cancel() { journey = null; }
for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'pagehide']) {
  window.addEventListener(event, cancel, {passive: true});
}
reduced.addEventListener('change', cancel);

cover.addEventListener('focusin', () => {
  if (!reduced.matches && progress > .2) {
    window.scrollTo({top: 0, behavior: 'instant'});
    resize();
  }
});
scene.addEventListener('focusin', () => {
  if (!reduced.matches && progress < .9) {
    product.scrollIntoView({behavior: 'instant'});
    resize();
  }
});

intro.dataset.lens = '';
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(resize);
  for (const node of [intro, cover, scene, fee]) observer.observe(node);
}
addEventListener('scroll', schedule, {passive: true});
addEventListener('pageshow', resize);
if (!('ResizeObserver' in window)) addEventListener('resize', resize);
reduced.addEventListener('change', resize);
render(performance.now());
