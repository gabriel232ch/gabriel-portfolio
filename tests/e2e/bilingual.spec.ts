import { expect, test, type Page } from '@playwright/test';

test.use({contextOptions:{reducedMotion:'reduce'}});

// A locator click can scroll the sticky header into the middle of the page
// before activation, changing the very reading position under test.
async function switchInPlace(page: Page) {
  const link = page.locator('[data-language]');
  await expect(link).toBeInViewport();
  const box = (await link.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

const routes = [
  '/', '/work/ai-price-check/', '/work/yuye/', '/work/why-some-people-choose-smaller-companies/',
  '/work/olist-marketplace-analysis/', '/work/luxury-handbag-pricing-architecture/',
];

test('each Chinese page has a direct English counterpart and localized in-site links without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({baseURL, javaScriptEnabled:false, viewport:{width:320,height:750}});
  for (const path of routes) {
    expect((await page.goto('/zh' + path))?.ok()).toBe(true);
    await expect(page.locator('html')).toHaveAttribute('lang','zh-CN');
    await expect(page.locator('h1').first()).toContainText(/[\u4e00-\u9fff]/);
    await expect(page.locator('[data-language]')).toHaveAttribute('href',path);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://gabrielchen.me/zh' + path);
    await expect(page.locator('link[hreflang=en]')).toHaveAttribute('href','https://gabrielchen.me' + path);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content',/[\u4e00-\u9fff]/);
    await expect(page.locator('a:not([data-language]):is([href="/"],[href^="/#"],[href^="/work/"])')).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(321);
  }
  await page.close();
});

test('switching languages keeps the chosen quote and the conflicting source', async ({page}) => {
  await page.goto('/work/ai-price-check/');
  await page.locator('.prompt-picker button').last().click();
  await page.locator('.mismatch input').check();
  await page.locator('[data-language]').click();
  await expect(page).toHaveURL(/\/zh\/work\/ai-price-check\/$/);
  await expect(page.locator('[data-question]')).toContainText('年费是多少');
  await expect(page.locator('.verdict strong')).toHaveText('向团队核实');
  await page.locator('.mismatch input').uncheck();
  await expect(page.locator('.verdict strong')).toHaveText('报价正确');
  await page.locator('.prompt-picker button').first().click();
  await expect(page.locator('.verdict strong')).toHaveText('引用了旧价');
});

test('the ledger keeps the corrected category and confirmation in both directions', async ({page}) => {
  await page.goto('/zh/#yuye');
  await page.locator('.sample-pick button').nth(1).click();
  await page.locator('.ticket select').selectOption({label:'交通'});
  await expect(page.locator('[data-state]')).toContainText('已更新草稿');
  await page.locator('[data-demo]').click();
  await switchInPlace(page);
  await expect(page).toHaveURL(/\/#yuye$/);
  await expect(page.locator('.confirmed .entry small')).toHaveText('Transport');
  await expect(page.locator('[data-demo]')).toBeInViewport();
  await page.locator('[data-demo]').click();
  await page.locator('[data-language]').click();
  await expect(page.locator('[data-type]')).toHaveText('转账');
  await expect(page.locator('.impact b')).toHaveText('$0.00');
  await expect(page.locator('[data-state]')).toContainText('不计入支出');
});

test('research panels, month labels and chapter links follow the language', async ({page}) => {
  await page.goto('/zh/');
  await page.locator('.delay-pick label').first().click();
  await expect(page.locator('[data-answer]')).toContainText('收货前');
  await page.locator('#olist .study-extra summary').first().click();
  await page.locator('[data-matrix-range]').focus();
  await page.keyboard.press('Home');
  await expect(page.locator('[data-matrix-range]')).toHaveAttribute('aria-valuetext','2018 年 1 月');
  await page.locator('.research-top [href="#chanel"]').click();
  await page.locator('#chanel .study-extra summary').first().click();
  await page.locator('[data-portrait-year="1"]').click();
  await expect(page.locator('[data-portrait-title]')).toContainText('下滑');
  await page.locator('[data-language]').click();
  await expect(page).toHaveURL(/\/#chanel$/);
  await expect(page.locator('#chanel')).toBeVisible();
  await expect(page.locator('[data-portrait-title]')).toHaveText('All three measures fell.');
});
