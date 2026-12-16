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
