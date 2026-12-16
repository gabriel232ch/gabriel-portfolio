import { expect, test } from '@playwright/test';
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
