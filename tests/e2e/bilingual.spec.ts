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
  '/', '/work/ai-price-check/', '/work/yuye/', '/work/enterprise-content-agent/', '/work/why-some-people-choose-smaller-companies/',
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
  await page.locator('.prompt-picker button').nth(2).click();
  await page.locator('[data-language]').click();
  await expect(page).toHaveURL(/\/zh\/work\/ai-price-check\/$/);
  await expect(page.locator('[data-question]')).toContainText('极简排期工具');
  await expect(page.locator('.verdict strong')).toContainText('现价需人工确认');
  await page.locator('.prompt-picker button').nth(1).click();
  await expect(page.locator('.verdict strong')).toContainText('直接询价，结果准确');
  await page.locator('.prompt-picker button').first().click();
  await expect(page.locator('.verdict strong')).toContainText('旧价来源');
});

test('the ledger keeps the corrected category and confirmation in both directions', async ({page}) => {
  await page.goto('/zh/#yuye');
  await page.locator('.ticket select').selectOption({label:'交通'});
  await expect(page.locator('[data-state]')).toContainText('草稿已更新');
  await page.locator('[data-demo]').click();
  await switchInPlace(page);
  await expect(page).toHaveURL(/\/#yuye$/);
  await expect(page.locator('.confirmed .entry small')).toHaveText('Transport');
  await expect(page.locator('[data-demo]')).toBeInViewport();
  await page.locator('[data-demo]').click();
  await page.locator('[data-language]').click();
  await expect(page.locator('[data-type]')).toHaveText('转账');
  await expect(page.locator('.impact b')).toHaveText('¥0.00');
  await expect(page.locator('[data-state]')).toContainText('不计入支出');
});

test('research panels, month labels and chapter links follow the language', async ({page}) => {
  await page.goto('/zh/#olist');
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

test('Samsung case stays bilingual with market share findings and regional report details', async ({page}) => {
  for (const zh of [false, true]) {
    await page.goto(zh ? '/zh/#samsung' : '/#samsung');
    const story = page.locator('#samsung');
    await expect(story.locator('.case-dek')).toContainText(zh ? '价格带' : 'declining refrigerator share');
    await expect(story.locator('.case-answer p:visible')).toContainText('550–600');
    await story.locator('.case-path button').first().click();
    await expect(story.locator('.case-answer p:visible')).toContainText('GfK');
    await story.locator('summary').click();
    await expect(story.locator('details p')).toContainText(zh ? '总部负责人' : 'HQ lead');
    await expect(story.locator('details p')).toContainText(zh ? '区域分公司总经理' : 'regional general managers');
  }
});

test('each home page opens with two product demos and links to the first market test', async ({page}) => {
  for (const prefix of ['', '/zh']) {
    await page.goto(prefix + '/');
    const cover = page.locator('.intro-copy');
    await expect(cover.getByRole('heading', {level:1})).toHaveText(prefix ? /我是\s*Gabriel/ : 'I’m Gabriel');
    await expect(cover.locator('.cover-lead')).toContainText(prefix ? /用 AI 开发产品.*近期项目/ : /products with AI.*recent projects/);
    const products = cover.locator('a.cover-product');
    await expect(cover.locator('.cover-more')).toHaveAttribute('href', '#research');
    await expect(products).toHaveCount(3);
    await expect(products.locator('h2')).toHaveText(prefix
      ? ['FactVane', '余页 YUYE', '企业内容 Agent 平台']
      : ['FactVane', 'YUYE Ledger', 'Enterprise Content Agent']);
    await expect(products.locator('p')).toHaveText(prefix
      ? [/核验工具.*错误来源/, /自然语言记账工具.*确认后入账/, /事实核查.*定稿由人完成/]
      : [/prices AI tools quote.*source/, /Natural-language ledger.*confirms/, /drafting and fact-checking.*editors approve/]);
    for (const product of await products.all()) {
      await expect(product).toBeInViewport({ratio:1});
    }
    await page.locator('.jump').click();
    await expect(page.locator('#product-title')).toBeInViewport();
    await expect(page).toHaveURL(/#yuye$/);
    const outreach = page.locator('.price-links a[href$="#release"]');
    await expect(outreach).toHaveAttribute('href', prefix + '/work/ai-price-check/#release');
    await outreach.click();
    await expect(page.locator('#release')).toBeInViewport();
    await expect(page.locator('#outreach')).toContainText(prefix ? '潜在客户' : 'prospective teams');
  }
});

test('the agent workflow keeps the chosen step across languages and opens the case study', async ({page}) => {
  await page.goto('/zh/');
  await page.locator('.intro-copy a[href="#workflow"]').click();
  await expect(page.locator('#workflow-title')).toBeInViewport();
  const wb = page.locator('#workflow [data-agent-workbench]');
  await wb.getByRole('tab', { name: /Skill 起草与初审/ }).click();
  await expect(wb.locator('[data-gate-pill]')).toContainText('拦截');
  await switchInPlace(page);
  await expect(page).toHaveURL(/\/#workflow$/);
  await expect(wb.getByRole('tab', { name: /Draft & Check/ })).toHaveAttribute('aria-selected', 'true');
  await expect(wb.locator('[data-gate-pill]')).toContainText('Blocked');
  await page.locator('#workflow .workflow-intro a.read').click();
  await expect(page).toHaveURL(/\/work\/enterprise-content-agent\/$/);
  await expect(page.locator('#agent-case-title')).toBeInViewport();
});

test('switching during the opening follows the selected product', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/');
  await page.locator('.demo-link').click();
  await expect(page).toHaveURL(/#price-check$/);
  // Freeze the scroll partway through so this also exercises fast devices.
  await page.keyboard.press('Shift');
  await page.locator('.intro').evaluate(el => window.scrollTo({top:el.clientHeight / 3, behavior:'instant'}));
  await switchInPlace(page);
  await expect(page).toHaveURL(/\/zh\/#price-check$/);
  await expect(page.locator('.price-iris')).toHaveCSS('opacity', '1');
  await expect(page.locator('.prompt-picker')).toBeInViewport();
});

test('a language change at the end of the lens keeps the first demo ready to use', async ({page}) => {
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/#price-check');
  await expect(page.locator('.price-iris')).toHaveCSS('opacity', '1');
  await page.locator('.prompt-picker button').last().click();
  await switchInPlace(page);
  await expect(page).toHaveURL(/\/zh\/#price-check$/);
  await expect(page.locator('.price-iris')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('.price-iris')).toHaveCSS('opacity', '1');
  await expect(page.locator('[data-fee]')).toHaveText('$12.50–$15');
  await expect(page.locator('.prompt-picker')).toBeInViewport();
  await page.locator('.prompt-picker button').first().click();
  await expect(page.locator('[data-fee]')).toHaveText('$12.50');
});

test('Chinese demo copy stays consistent when cycling through each example', async ({page}) => {
  await page.goto('/zh/#price-check');
  const quote = page.locator('[data-proof]');
  const question = quote.locator('[data-question], [data-reply], [data-citation], .verdict p');
  const initial = await question.allTextContents();
  await quote.getByRole('button', {name:'② 直接询价'}).click();
  await expect(quote.locator('[data-fee]')).toHaveText('$8.25');
  await quote.getByRole('button', {name:'③ 官网矛盾'}).click();
  await expect(quote.locator('[data-help-card]')).toHaveAttribute('data-conflict','true');
  await quote.getByRole('button', {name:'① 请 AI 推荐'}).click();
  await expect(question).toHaveText(initial);
  await expect(quote.locator('[data-fee]')).toHaveText('$12.50');

  const ledger = page.locator('#yuye');
  const save = ledger.getByRole('button', {name:'确认入账'});
  await expect(save).toBeVisible();
  await ledger.getByRole('button', {name:'充交通卡'}).click();
  await expect(ledger.locator('.impact b')).toHaveText('¥0.00');
  await expect(ledger.locator('[data-state]')).toContainText('预付充值');
  await save.click();
  await expect(ledger.locator('[data-state]')).toContainText('本月支出不变');
  await ledger.getByRole('button', {name:'转账'}).click();
  await expect(ledger.locator('[data-state]')).toContainText('不计入支出');
  await expect(save).toBeVisible();
});
