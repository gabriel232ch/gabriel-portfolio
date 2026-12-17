// Native sticky positioning keeps the cover and the study together, including
// during momentum scrolling. Only the artwork follows the eased playhead.
const intro = document.querySelector<HTMLElement>('.intro')!;
const cover = intro.querySelector<HTMLElement>('.cover')!;
const copy = cover.querySelector<HTMLElement>('.intro-copy')!;
const plane = cover.querySelector<HTMLElement>('.flight')!;
const lens = cover.querySelector<HTMLElement>('.seek')!;
const work = document.querySelector<HTMLElement>('#work')!;
const market = document.querySelector<HTMLElement>('#samsung')!;
const scene = market.querySelector<HTMLElement>('.exposure')!;
const iris = scene.querySelector<HTMLElement>('.room-frame')!;
const landscape = scene.querySelector<HTMLElement>('.landscape')!;
const room = landscape.querySelector<HTMLElement>('.room')!;
const panel = scene.querySelector<HTMLElement>('.case-frame')!;
const masthead = document.querySelector<HTMLElement>('.masthead')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const path = market.querySelector<HTMLElement>('.case-path')!;
const buttons = Array.from(path.querySelectorAll('button'));
const notes = market.querySelectorAll<HTMLElement>('.case-answer p');
const captions = market.querySelectorAll<HTMLElement>('.measure div');
let chosen = false;
let autoStage = -1;
function show(index: number) {
  if (market.dataset.stage === String(index)) return;
  buttons.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
    captions[i].hidden = notes[i].hidden = i !== index;
  });
  market.dataset.stage = String(index);
}
function resolveAutoStage(t: number) {
  if (journey) return 2;
  if (autoStage === -1) return t >= .89 ? 2 : t >= .71 ? 1 : 0;
  if (autoStage === 0) return t >= .89 ? 2 : t >= .71 ? 1 : 0;
  if (autoStage === 1) return t >= .89 ? 2 : t < .685 ? 0 : 1;
  return t < .685 ? 0 : t < .865 ? 1 : 2;
}
path.hidden = false;
buttons.forEach((button, i) => button.addEventListener('click', () => {
  chosen = true;
  show(i);
}));

function ease(t: number, start: number, end: number) {
  const u = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return u * u * (3 - 2 * u);
}

let distance = 1, width = 1, height = 1;
let originX = 0, originY = 0, radius = 0, pictureHeight = 0;
let progress = 0, previousTime = 0, frame = 0;
let needsMeasure = true;
let previousY = window.scrollY;
let shortCover = reduced.matches;
let journey: { start: number; from: number } | null = null;

// Read the untransformed geometry only when sizes change. The lens centre
// and radius are relative to the square artwork, independent of screen size.
function measure() {
  // Once the opening is behind the reader, changing motion preferences
  // must not move the section they are reading by the full sticky travel.
  const nextDistance = intro.offsetHeight;
  if (shortCover !== reduced.matches && previousY >= distance) {
    window.scrollTo({ top: previousY + nextDistance - distance, behavior: 'instant' });
  }
  shortCover = reduced.matches;
  distance = Math.max(1, nextDistance);
  width = Math.max(1, scene.offsetWidth);
  height = Math.max(1, scene.offsetHeight);
  pictureHeight = room.offsetHeight;
  originX = lens.offsetLeft + lens.offsetWidth * .632;
  originY = lens.offsetTop + lens.offsetWidth * .357;
  radius = lens.offsetWidth * .345;
}

function paint(t: number) {
  const leave = ease(t, .035, .232);
  const fly = ease(t, 0, .31);
  const travel = ease(t, .09, .365);
  const open = ease(t, .295, .565);
  const enter = ease(t, .445, .625);

  intro.toggleAttribute('data-opening-active', t > 0 && t < 1);

  copy.style.opacity = (1 - leave).toFixed(4);
  copy.style.transform = leave === 0 ? '' : `translate3d(0,${(-leave * 9).toFixed(3)}%,0) scale(${(1 - leave * .05).toFixed(4)})`;
  cover.style.pointerEvents = t > .2 ? 'none' : '';
  plane.style.transform = fly === 0 ? '' : `translate3d(${(fly * 145).toFixed(2)}%,${(-fly * 77).toFixed(2)}%,0) rotate(${(-fly * 6).toFixed(3)}deg)`;
  plane.style.opacity = (1 - ease(t, .14, .29)).toFixed(4);

  const cx = originX + (width / 2 - originX) * travel;
  const cy = originY + (height / 2 - originY) * travel;
  const size = 1 + 2.35 * ease(t, .095, .445);
  lens.style.transform = travel === 0 && size === 1 ? '' : `translate3d(${(cx - originX).toFixed(2)}px,${(cy - originY).toFixed(2)}px,0) scale(${size.toFixed(4)})`;
  lens.style.opacity = (1 - ease(t, .285, .355)).toFixed(4);

  // An expanding round window, with an inverse transform on the painting.
  // The picture stays proportional. No animated mask or text re-rasterization.
  const reveal = ease(t, .26, .32);
  iris.style.opacity = reveal.toFixed(4);
  if (reveal > 0 && open < 1) {
    const r = radius * size + open * (Math.hypot(width, height) * .54 - radius * size);
    const dx = cx - width / 2, dy = cy - height / 2;
    const sx = Math.max(.002, (2 * r) / width), sy = Math.max(.002, (2 * r) / height);
    iris.style.transform = `translate3d(${dx.toFixed(2)}px,${dy.toFixed(2)}px,0) scale(${sx.toFixed(5)},${sy.toFixed(5)})`;
    iris.style.borderRadius = '50%';
    // Pull back from the window. On phones the artwork only covers the
    // upper part of the panel, so follow it upwards as the window opens.
    const zoom = 1 + (1 - open) * 1.22;
    const windowPan = pictureHeight < height ? 0 : Math.min(
      Math.max(0, width - cx - r - 1),
      width * .27 * (1 - ease(t, .31, .44))
    );
    const shiftX = -width * .49 * (zoom - 1) - windowPan;
    const shiftY = pictureHeight < height
      ? (zoom - 1) * height / 2 + Math.max(0, Math.min(cy - r, cy - pictureHeight * zoom * .32))
      : height * .13 * (zoom - 1);
    landscape.style.transform = `scale(${(1 / sx).toFixed(5)},${(1 / sy).toFixed(5)}) translate3d(${(shiftX - dx).toFixed(2)}px,${(shiftY - dy).toFixed(2)}px,0) scale(${zoom.toFixed(5)})`;
  } else {
    iris.style.transform = iris.style.borderRadius = landscape.style.transform = '';
  }
  panel.style.opacity = enter.toFixed(4);
  panel.style.transform = enter === 1 ? '' : `translate3d(0,${(32 * (1 - enter)).toFixed(2)}px,0)`;
  scene.style.pointerEvents = enter > .6 ? '' : 'none';
}

function render(now: number) {
  frame = 0;
  if (needsMeasure) measure();
  let y = window.scrollY;
  if (journey) {
    const elapsed = Math.max(0, now - journey.start) / 2600;
    const pct = .62 * ease(elapsed, 0, .76) + .38 * ease(elapsed, .58, 1);
    y = journey.from + pct * (distance - journey.from);
    window.scrollTo({ top: y, behavior: 'instant' });
    if (elapsed >= 1) {
      journey = null;
      work.focus({preventScroll: true});
    } else {
      schedule();
    }
  }
  previousY = y;
  masthead.classList.toggle('compact', y > 16);
  const target = reduced.matches ? 1 : Math.max(0, Math.min(1, y / distance));
  if (!needsMeasure && target === progress) {
    if (!chosen) {
      autoStage = resolveAutoStage(progress);
      show(autoStage);
    }
    return;
  }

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
  // Link navigation goes directly to the finding, without flashing past
  // the intermediate copy. Each comparison remains manually selectable.
  if (!chosen) {
    autoStage = resolveAutoStage(needsMeasure ? target : progress);
    show(autoStage);
  }
  needsMeasure = false;
  if (reduced.matches) {
    intro.removeAttribute('data-opening-active');
    for (const layer of [cover, copy, plane, lens, iris, landscape, panel, scene]) {
      for (const name of ['transform', 'opacity', 'border-radius', 'pointer-events']) {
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
const jump = cover.querySelector<HTMLAnchorElement>('.jump')!;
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
panel.addEventListener('focusin', () => {
  if (!reduced.matches && progress < .6) market.scrollIntoView({behavior: 'instant'});
});

intro.dataset.lens = '';
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(resize);
  for (const node of [intro, cover, scene]) observer.observe(node);
}
addEventListener('scroll', schedule, {passive: true});
addEventListener('pageshow', resize);
if (!('ResizeObserver' in window)) addEventListener('resize', resize);
reduced.addEventListener('change', resize);
render(performance.now());
