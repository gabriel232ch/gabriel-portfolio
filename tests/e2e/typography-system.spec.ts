import { expect, test } from '@playwright/test';

const productionRoutes = [
  '/',
  '/work/luxury-handbag-pricing-architecture/',
  '/work/olist-marketplace-analysis/',
  '/work/why-some-people-choose-smaller-companies/',
];

test('headings and evidence share the same lining figures throughout the site', async ({ page }) => {
  for (const route of productionRoutes) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const styles = await page.locator('h1, h2, .result, .ledger b, .receipt strong, .observations strong, .review-group strong, .report-brief dd, .inquiry-brief dd').evaluateAll(nodes =>
      nodes.map(node => {
        const css = getComputedStyle(node);
        return { family: css.fontFamily, digits: css.fontVariantNumeric, label: node.className || node.nodeName };
      }));
    expect(styles.length).toBeGreaterThan(2);
    for (const style of styles) {
      expect(style.family, route + style.label).toContain('DM Sans Variable');
      expect(style.digits, route + style.label).toContain('lining-nums');
    }
  }
});

test('the headline, body and receipt keep a clear hierarchy on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/#work');
  const size = (selector: string) => page.locator(selector).first().evaluate(node => parseFloat(getComputedStyle(node).fontSize));
  expect(await size('.result')).toBeGreaterThanOrEqual(16);
  expect(await size('#olist-title')).toBeGreaterThan(2 * await size('.result'));
  expect(await size('.receipt strong')).toBeGreaterThan(await size('#olist-title'));
  await expect(page.locator('.ledger b').first()).toHaveCSS('font-variant-numeric', /tabular-nums/);
  await page.goto('/work/olist-marketplace-analysis/');
  await expect(page.locator('.review-group').first()).toHaveCSS('font-variant-numeric', /tabular-nums/);
});
