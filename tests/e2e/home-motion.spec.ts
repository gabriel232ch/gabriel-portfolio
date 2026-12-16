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

test('the lens hands off to the market analysis and keeps a manual choice', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const sample = (progress: number) => page.evaluate(p => {
    const height = document.querySelector<HTMLElement>('.intro')!.offsetHeight;
    window.scrollTo({top: height * p, behavior: 'instant'});
  }, progress);
  const selected = page.locator('.case-path [aria-pressed=true]');
  await sample(.32);
  await expect(page.locator('.exposure')).toHaveCSS('clip-path', /^circle\([1-9]/);
  await sample(.63);
  await expect(selected).toHaveText('Market');
  await expect(page.locator('.measure div:visible')).toContainText('South China');
  await sample(.79);
  await expect(selected).toHaveText('Price');
  await expect(page.locator('.measure div:visible')).toContainText('8,000–10,000');
  await sample(1);
  await expect(selected).toHaveText('Capacity');
  await expect(page.locator('.measure div:visible')).toContainText('550–600 L');
  await page.locator('.case-path button').first().click();
  await sample(.81);
  await expect(selected).toHaveText('Market');
  await expect(page.locator('.exposure')).toHaveCSS('clip-path', 'none');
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
