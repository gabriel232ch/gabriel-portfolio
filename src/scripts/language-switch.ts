// Save a one-use snapshot only on deliberate language changes. No free text,
// ledger records or personal details are kept. Plain links work without JS.
const link = document.querySelector<HTMLAnchorElement>('[data-language]')!;
const key = 'portfolio:language-switch';
const all = <T extends Element>(selector:string) => [...document.querySelectorAll<T>(selector)];
const sections = () => all<HTMLElement>('main :is(section:not(.intro), article, .demo, .price-lab, .build-notes, figure, details, h2, h3)');
const buttons = () => all<HTMLButtonElement>('main button[aria-pressed]:not([data-theme-toggle])');
const tabs = () => all<HTMLButtonElement>('main button[role="tab"][aria-selected]');
const sliders = () => all<HTMLInputElement>('main input[type="range"]');
const toggles = () => all<HTMLInputElement>('main input:is([type="checkbox"],[type="radio"])');
const details = () => all<HTMLDetailsElement>('main details');
const category = document.querySelector<HTMLSelectElement>('.ticket select');

function snapshot() {
  let anchor = -1;
  let offset = 0;
  const cover = document.querySelector<HTMLElement>('.intro[data-lens]');
  // A visitor who chose the price demo can switch languages mid-transition.
  // Honor that destination even before the lens has finished opening.
  if (scrollY > 10 && (!cover || scrollY >= cover.offsetHeight * .4 || location.hash === '#price-check')) {
    let distance = Infinity;
    sections().forEach((node, index) => {
      // The sticky cover still has layout boxes after its titles fade away.
      if (cover?.contains(node)) return;
      const box = node.getBoundingClientRect();
      if (!box.height || box.bottom <= 0 || box.top > innerHeight) return;
      const d = Math.abs(box.top - innerHeight * .24);
      if (d < distance) { anchor = index; offset = box.top; distance = d; }
    });
  }
  return {
    path: link.pathname, time: Date.now(), anchor, offset,
    selected: buttons().map(b => b.getAttribute('aria-pressed') === 'true'),
    activeTabs: tabs().map(t => t.getAttribute('aria-selected') === 'true'),
    ranges: sliders().map(s => s.value),
    checked: toggles().map(t => t.checked),
    expanded: details().map(d => d.open),
    category: category?.value,
    confirmed: !!document.querySelector('.ticket.confirmed'),
  };
}

function remember(event: MouseEvent) {
  link.hash = location.hash;
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  try { sessionStorage.setItem(key, JSON.stringify(snapshot())); } catch { /* storage disabled */ }
}

function restore() {
  let state: ReturnType<typeof snapshot>;
  try {
    const data = sessionStorage.getItem(key);
    if (!data) return;
    sessionStorage.removeItem(key);
    state = JSON.parse(data);
  } catch { return; }
  if (state?.path !== location.pathname || Date.now() - state.time > 60_000) return;
  details().forEach((d,i) => { d.open = !!state.expanded[i]; });
  buttons().forEach((b,i) => {
    if (state.selected[i] && b.getAttribute('aria-pressed') !== 'true') b.click();
  });
  tabs().forEach((t,i) => {
    if (state.activeTabs?.[i] && t.getAttribute('aria-selected') !== 'true') t.click();
  });
  toggles().forEach((t,i) => {
    if (state.checked[i] !== t.checked && (t.type === 'checkbox' || state.checked[i])) t.click();
  });
  sliders().forEach((s,i) => {
    if (s.value === state.ranges[i]) return;
    s.value = state.ranges[i];
    s.dispatchEvent(new Event('input', { bubbles:true }));
  });
  if (category && state.category && category.value !== state.category && !category.closest('[hidden]')) {
    category.value = state.category;
    category.dispatchEvent(new Event('change', { bubbles:true }));
  }
  if (state.confirmed) document.querySelector<HTMLButtonElement>('.ticket [data-demo]')?.click();
  const anchor = sections()[state.anchor];
  function align() {
    if (anchor?.getBoundingClientRect().height) {
      // During the lens transition the price sheet is pinned, so its
      // viewport position alone cannot identify the end of the opening.
      const cover = anchor.closest('#work') ? document.querySelector<HTMLElement>('.intro[data-lens]') : null;
      const y = scrollY + anchor.getBoundingClientRect().top - state.offset;
      scrollTo({top: Math.max(cover?.offsetHeight ?? 0, y), behavior:'instant'});
    } else if (state.anchor === -1) scrollTo({top:0, behavior:'instant'});
  }
  align();
  // Static fragment targeting and web font layout can both run after DOM ready.
  addEventListener('load', () => requestAnimationFrame(align), {once:true});
}

link.hash = location.hash;
addEventListener('hashchange', () => { link.hash = location.hash; });
link.addEventListener('click', remember);
link.addEventListener('pointerdown', () => { link.hash = location.hash; });
if (document.readyState !== 'complete') addEventListener('DOMContentLoaded', restore, { once:true });
else queueMicrotask(restore);
export {};
