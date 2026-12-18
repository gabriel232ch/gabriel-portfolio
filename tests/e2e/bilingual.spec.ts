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

test('Samsung separates the market share analysis from pricing and weekly reporting', async ({page}) => {
  for (const zh of [false, true]) {
    await page.goto(zh ? '/zh/#samsung' : '/#samsung');
    const story = page.locator('#samsung');
    await expect(story.locator('.case-dek')).toContainText(zh ? '市场份额' : 'losing share');
    await expect(story.locator('.case-answer p:visible')).toContainText('550–600');
    await story.locator('.case-path button').first().click();
    await expect(story.locator('.case-answer p:visible')).toContainText('GfK');
    await story.locator('summary').click();
    await expect(story.locator('details p')).toContainText(zh ? '总部负责人' : 'HQ lead');
    await expect(story.locator('details p')).toContainText(zh ? '区域分公司总经理' : 'regional general managers');
    const experience = page.locator('.background details').filter({hasText:zh ? '三星' : 'Samsung'});
    await experience.locator('summary').click();
    await expect(experience).toContainText('4–5');
    await expect(experience).toContainText(zh ? '建议零售价' : 'recommended retail price');
    await expect(experience).toContainText(zh ? '经销商' : 'dealers');
    await expect(experience).toContainText(zh ? '我每次准备四大渠道的销售周报' : 'my prep time');
  }
});

test('each home page opens with two product demos and links to the first market test', async ({page}) => {
  for (const prefix of ['', '/zh']) {
    await page.goto(prefix + '/');
    const cover = page.locator('.intro-copy');
    await expect(cover.getByRole('heading', {level:1})).toHaveText(prefix ? '最近在做' : 'Current projects');
    await expect(cover).not.toContainText(/Gabriel Chen|陈文涛|University|大学/);
    const products = cover.getByRole('link');
    await expect(products).toHaveCount(2);
    await expect(products.locator('h2')).toHaveText(prefix
      ? ['AI 报价核查', '余页 · AI 记账']
      : ['AI Price Check', 'YUYE Ledger']);
    await expect(products.locator('p')).toHaveText(prefix
      ? [/现价.*来源/, /截图.*确认/]
      : [/source.*price/, /screenshots.*review/]);
    for (const product of await products.all()) {
      await expect(product).toBeInViewport({ratio:1});
    }
    await page.locator('.jump').click();
    await expect(page.locator('#product-title')).toBeInViewport();
    await expect(page).toHaveURL(/#yuye$/);
    const outreach = page.locator('.price-links a[href$="#outreach"]');
    await expect(outreach).toHaveAttribute('href', prefix + '/work/ai-price-check/#outreach');
    await outreach.click();
    await expect(page.locator('#outreach')).toBeInViewport();
    await expect(page.locator('#outreach')).toContainText(prefix ? '潜在用户' : 'prospective users');
  }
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
  await expect(page.locator('[data-fee]')).toHaveText('$120');
  await expect(page.locator('.prompt-picker')).toBeInViewport();
  await page.locator('.prompt-picker button').first().click();
  await expect(page.locator('[data-fee]')).toHaveText('$84');
});

test('Chinese demo copy stays consistent when cycling through each example', async ({page}) => {
  await page.goto('/zh/#price-check');
  const quote = page.locator('[data-proof]');
  const question = quote.locator('[data-question], [data-reply], [data-citation], .verdict p');
  const initial = await question.allTextContents();
  await quote.getByRole('button', {name:'直接问价'}).click();
  await expect(quote.locator('[data-fee]')).toHaveText('$120');
  await quote.getByRole('button', {name:'请 AI 推荐'}).click();
  await expect(question).toHaveText(initial);
  await expect(quote.locator('[data-fee]')).toHaveText('$84');

  const ledger = page.locator('#yuye');
  const save = ledger.getByRole('button', {name:'确认入账'});
  await expect(save).toBeVisible();
  await ledger.getByRole('button', {name:'地铁'}).click();
  await expect(ledger.locator('[data-state]')).toContainText('交通');
  await ledger.getByRole('combobox').selectOption({label:'交通'});
  await save.click();
  await expect(ledger.locator('.entry small')).toHaveText('交通');
  await ledger.getByRole('button', {name:'再试试转账'}).click();
  await expect(ledger.locator('[data-state]')).toContainText('不计入支出');
  await expect(save).toBeVisible();
});
