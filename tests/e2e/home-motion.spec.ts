import { expect, test } from '@playwright/test';

test('Home narrative stages enter once they reach the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');

  const stages = page.locator('[data-home-motion]:visible');
  expect(await stages.count()).toBeGreaterThan(0);

  for (const stage of await stages.all()) {
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toHaveAttribute('data-motion-state', 'entered');
  }
});

test('reduced motion preserves all Home information without displacement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const art = page.locator('.flight, .flight img, .intro-copy, .room, .demo, .receipt');
  const transforms = () => art.evaluateAll(nodes => nodes.map(node => getComputedStyle(node).transform));
  const before = await transforms();
  expect(before).toHaveLength(6);
  await page.locator('#work').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('.masthead')?.classList.contains('compact'));
  expect(await transforms()).toEqual(before);
  const statics = await art.evaluateAll(nodes => nodes.every(node =>
    getComputedStyle(node).animationName === 'none' && getComputedStyle(node).opacity === '1'));
  expect(statics).toBe(true);
  await expect(page.locator('[data-home-ambient]')).toHaveCount(0);

  await expect(page.locator('[data-home-chapter="olist"]')).toBeVisible();
  for (const id of ['chanel', 'smaller-companies']) {
    await page.locator('.research-top a[href="#' + id + '"]').click();
    await expect(page.locator('#' + id)).toBeVisible();
  }
});

test('unsupported IntersectionObserver browsers enter Home stages immediately', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: undefined,
    });
  });
  await page.goto('/');

  const stages = page.locator('[data-home-motion]');
  expect(await stages.count()).toBeGreaterThan(0);

  for (const stage of await stages.all()) {
    await expect(stage).toHaveAttribute('data-motion-state', 'entered');
  }
});

test('the lens reveals the quoted price within one screen of scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const sample = (progress: number) => page.evaluate(p => {
    const height = document.querySelector<HTMLElement>('.intro')!.offsetHeight;
    window.scrollTo({top: height * p, behavior: 'instant'});
  }, progress);
  const aperture = page.locator('.price-iris');
  await sample(.4);
  await expect(aperture).toHaveCSS('clip-path', /^circle/);
  await expect(aperture).toHaveCSS('opacity', '1');
  await expect(page.locator('.price-stage')).toHaveCSS('position', 'sticky');
  await expect.poll(() => page.locator('[data-fee]').evaluate(el => {
    const b = el.getBoundingClientRect();
    const center = (innerHeight + document.querySelector('.masthead')!.getBoundingClientRect().height) / 2;
    return Math.hypot((b.x + b.width / 2 - innerWidth / 2) / innerWidth, (b.y + b.height / 2 - center) / innerHeight);
  })).toBeLessThan(.14);
  await sample(1);
  await expect(aperture).toHaveCSS('clip-path', 'none');
  await expect(page.locator('#price-title')).toBeInViewport();
  await expect(page.locator('#samsung')).not.toBeInViewport();
  await sample(0);
  await expect(page.locator('.intro-copy')).toHaveCSS('opacity', '1');
  await expect(aperture).toHaveCSS('opacity', '0');
  await expect(page.locator('.demo-link')).toBeInViewport();
});

test('the later market study follows scroll until the reader chooses a step', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const position = (fraction: number) => page.locator('#samsung').evaluate((el, f) => {
    window.scrollBy({top: el.getBoundingClientRect().top - innerHeight * f, behavior: 'instant'});
  }, fraction);
  const selected = page.locator('.case-path [aria-pressed=true]');
  await position(.6);
  await expect(selected).toHaveText('Market');
  await expect(page.locator('.measure div:visible')).toContainText('South China');
  await position(.36);
  await expect(selected).toHaveText('Price');
  await expect(page.locator('.measure div:visible')).toContainText('8,000–10,000');
  await position(.12);
  await expect(selected).toHaveText('Capacity');
  await expect(page.locator('.measure div:visible')).toContainText('550–600 L');
  await page.locator('.case-path button').first().click();
  await position(.36);
  await expect(selected).toHaveText('Market');
});

test('reduced motion keeps the finding and both examples directly accessible', async ({page}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#samsung');
  await expect(page.locator('.exposure')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('.case-answer p:visible')).toContainText('550–600 L');
  await page.locator('.sample-pick button').last().click();
  await expect(page.locator('.entry')).toContainText('Checking → Savings');
  await expect(page.locator('.impact b')).toHaveText('$0.00');
  await page.locator('[data-demo]').click();
  await expect(page.locator('[data-state]')).toContainText('Spending unchanged');
  await page.locator('.sample-pick button').first().click();
  await expect(page.locator('.impact b')).toHaveText('+€3.50');
  await expect(page.locator('[data-phase]')).toHaveText('Preview');
});

test('the opening allows reading time and releases both scenes when motion is reduced', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const copy = page.locator('.intro-copy');
  const stage = page.locator('.price-iris');
  await page.evaluate(() => window.scrollTo({top: document.querySelector<HTMLElement>('.intro')!.offsetHeight * .2, behavior: 'instant'}));
  await expect.poll(async () => Number(await copy.evaluate(el => getComputedStyle(el).opacity))).toBeLessThan(.8);
  await expect.poll(async () => Number(await copy.evaluate(el => getComputedStyle(el).opacity))).toBeGreaterThan(.4);
  await expect(stage).toHaveCSS('opacity', '0');
  await page.evaluate(() => window.scrollTo({top: document.querySelector<HTMLElement>('.intro')!.offsetHeight * .4, behavior: 'instant'}));
  await expect(stage).toHaveCSS('clip-path', /^circle/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(copy).toHaveCSS('opacity', '1');
  await expect(page.locator('.seek')).toHaveCSS('transform', 'none');
  await expect(stage).toHaveCSS('clip-path', 'none');
  await expect(page.locator('.price-paper')).toHaveCSS('transform', 'none');
  await expect(page.locator('.price-stage')).toHaveCSS('position', 'relative');
  await expect(page.locator('.intro')).toHaveCSS('position', 'relative');
  await expect(page.locator('.case-path [aria-pressed=true]')).toHaveText('Capacity');
});

test('the cover link plays through to the price check and yields to manual scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const jump = page.locator('.demo-link');
  const stage = page.locator('.price-iris');
  await jump.click();
  await page.waitForFunction(() => document.querySelector<HTMLElement>('.price-iris')?.style.clipPath.startsWith('circle'));
  await page.mouse.wheel(0, -3600);
  await expect(stage).toHaveCSS('opacity', '0');
  await expect(page.locator('.intro-copy')).toHaveCSS('opacity', '1');
  await expect(jump).toBeInViewport();
  await jump.click();
  await expect(page.locator('#price-check')).toBeFocused();
  await expect(stage).toHaveCSS('clip-path', 'none');
  await expect(page.locator('#price-title')).toBeInViewport();
});
