import { expect, test } from '@playwright/test';

test('landscapes cycle in both directions and the active print is decoded', async ({ page }) => {
  await page.goto('/');
  const next = page.getByRole('button', { name: 'Next landscape' });
  const previous = page.getByRole('button', { name: 'Previous landscape' });
  for (const [button, title] of [[previous, 'Embers'], [next, 'Daybreak'], [next, 'Blue hour']] as const) {
    await button.click();
    const active = page.locator('[data-plate][data-active="true"]');
    await expect(active).toHaveAttribute('data-title', title);
    await expect(page.locator('[data-print-title]')).toHaveText(title);
    expect(await active.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test('the study index links to three different reports and their interactive sections', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore work', exact: true }).click();
  await expect(page.locator('#work h2')).toBeInViewport();
  const studyLinks = page.locator('#work .study-page');
  await expect(studyLinks).toHaveCount(3);
  const paths = await studyLinks.evaluateAll(links => links.map(link => link.getAttribute('href')));
  expect(paths).toEqual([
    '/work/olist-marketplace-analysis/',
    '/work/luxury-handbag-pricing-architecture/',
    '/work/why-some-people-choose-smaller-companies/',
  ]);
  for (const id of ['olist-chart', 'chanel-chart', 'inquiry-questions']) {
    await page.locator('#work a[href="#' + id + '"]').click();
    await expect(page.locator('#' + id)).toBeInViewport();
    await expect(page.locator('#' + id)).toHaveCount(1);
  }
});

test.describe('HTML-only reading', () => {
  test.use({ javaScriptEnabled: false });

  test('Olist review rates retain their denominators without scripts', async ({ page }) => {
    await page.goto('/work/olist-marketplace-analysis/#review-split');
    const readout = page.locator('#review-split .review-group:visible');
    for (const [label, percent, counts] of [
      ['All reviews', '80.21%', '1,382 low scores out of 1,723 reviews'],
      ['Before delivery', '81.76%', '1,372 low scores out of 1,678 reviews'],
      ['After delivery', '22.22%', '10 low scores out of 45 reviews'],
    ]) {
      const radio = page.getByRole('radio', { name: label, exact: true });
      await radio.focus();
      await page.keyboard.press('Space');
      await expect(radio).toBeChecked();
      await expect(readout).toContainText(percent);
      await expect(readout).toContainText(counts);
    }
  });
});

test('study pages including the Olist period comparison fit on small phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  for (const route of ['olist-marketplace-analysis', 'luxury-handbag-pricing-architecture', 'why-some-people-choose-smaller-companies']) {
    await page.goto('/work/' + route + '/');
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, route).toBeLessThanOrEqual(1);
  }
});
