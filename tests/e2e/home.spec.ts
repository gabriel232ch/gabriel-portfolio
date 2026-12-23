import { expect, test } from '@playwright/test';

test('Home presents two demos and product decisions before the Samsung study', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Building AI products' })).toBeVisible();
  await expect(page.locator('.masthead nav a')).toHaveText(['Work', 'Research', 'About', 'Contact']);
  await expect(page.locator('.demo-link')).toHaveAttribute('href', '#price-check');
  await expect(page.locator('.jump')).toHaveAttribute('href', '#yuye');
  await page.locator('.demo-link').click();
  await expect(page).toHaveURL(/#price-check$/);
  await expect(page.locator('#price-check')).toBeFocused();
  await expect(page.locator('#price-title')).toBeInViewport();
  await expect(page.locator('#samsung')).not.toBeInViewport();
  expect(await page.locator('.opening #work, #work > [id], .build-notes, main > [id], #research > section').evaluateAll(nodes =>
    nodes.map(n => n.id || 'decisions'))).toEqual(['work', 'price-check', 'yuye', 'workflow', 'samsung', 'research', 'olist', 'chanel', 'smaller-companies', 'capabilities', 'about', 'contact']);
  await expect(page.locator('#research .read')).toHaveCount(3);
  await expect(page.locator('.study-extra[open]')).toHaveCount(0);
});

test('the receipt changes with the sample, including a minority before delivery', async ({ page }) => {
  await page.goto('/#olist');
  await expect(page.locator('[data-headline]')).toBeVisible();
  const controls = page.locator('.delay-pick');
  for (const [band, percent, counts] of [
    ['1–2', '10.91%', '91 of 834'],
    ['3–7', '71.54%', '1,028 of 1,437'],
    ['8+', '97.39%', '1,678 of 1,723'],
  ]) {
    const input = controls.getByRole('radio', { name: band });
    await input.focus();
    await page.keyboard.press('Space');
    await expect(input).toBeChecked();
    await expect(page.locator('[data-answer]')).toContainText(counts);
    await expect(page.locator('.receipt strong')).toHaveText(percent);
    await expect(page.locator('[data-headline]')).toBeVisible({ visible: band === '8+' });
    await expect(page.locator('.mobile-question')).toBeVisible({ visible: band !== '8+' });
  }
});

test('the Chanel comparison and AI sample are qualified on the cover', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#chanel .result')).toContainText('1.8% over FY2024');
  await expect(page.locator('.ledger figcaption')).toHaveText('FY2025 as a share of FY2023');
  await expect(page.locator('.ledger b')).toHaveText(['97.6%', '73.5%', '70.5%']);
  await expect(page.locator('.observations strong')).toHaveText('40 of 60');
  await expect(page.locator('.observations figcaption')).toContainText('information gap');
  await expect(page.locator('#smaller-companies')).not.toContainText(/[employer]|[employer]/);
});

test('Beyond work keeps curated captionless plates, full 11-photo lightbox, and keyboard focus return', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#about');
  await expect(page.locator('#now-title')).toHaveText('Beyond work');
  await expect(page.locator('[data-personal-plate]')).toHaveCount(6);
  await expect(page.locator('[data-personal-plate]').first()).toHaveAttribute('data-personal-plate', 'florence');
  await expect(page.locator('#about figcaption')).toHaveCount(0);
  await expect(page.locator('[data-now-item]')).toHaveCount(0);
  await expect(page.locator('#about a.snapshot')).toHaveCount(11);
  const first = page.locator('#about [data-personal-plate="florence"] .snapshot');
  await first.focus();
  await page.keyboard.press('Enter');
  const viewer = page.getByRole('dialog', { name: 'Photographs' });
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('p')).toContainText('1 / 11');
  await page.keyboard.press('ArrowLeft');
  await expect(viewer.locator('p')).toContainText('11 / 11');
  await page.keyboard.press('ArrowRight');
  await expect(viewer.locator('p')).toContainText('1 / 11');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(first).toBeFocused();

  const more = page.locator('#about [data-album-open]');
  await expect(more).toBeVisible();
  await more.click();
  await expect(viewer).toBeVisible();
  await expect(viewer.locator('p')).toContainText('7 / 11');
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
  await expect(more).toBeFocused();
});

test('Capabilities and Contact sections surface side projects and direct links', async ({ page, request }) => {
  await page.goto('/');

  const capabilities = page.locator('[data-home-capabilities]');
  await expect(capabilities).toBeVisible();
  await expect(capabilities).toContainText('USAspending');
  await expect(capabilities).toContainText('read-only MCP');
  await expect(capabilities.locator('details')).toHaveCount(0);
  await expect(capabilities.locator('.project-links a')).toHaveCount(2);
  await expect(capabilities).not.toContainText('TOEFL 105');
  await expect(capabilities).not.toContainText('Tools and languages');
  await expect(capabilities).not.toContainText('[employer]');
  await expect(capabilities).not.toContainText('[employer]');

  const contact = page.locator('[data-home-contact]');
  await expect(contact).toBeVisible();
  await expect(contact.getByRole('link', { name: 'gabrielchen060@gmail.com' })).toHaveAttribute(
    'href',
    'mailto:gabrielchen060@gmail.com',
  );
  await expect(contact.getByRole('link', { name: 'Resume PDF (EN)' })).toHaveAttribute(
    'href',
    '/resume/Gabriel-Chen-Resume-EN.pdf',
  );
  await expect(contact.getByRole('link', { name: 'Resume PDF (ZH)' })).toHaveAttribute(
    'href',
    '/resume/Gabriel-Chen-Resume-ZH.pdf',
  );
  await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/wentao-chen-476155367',
  );
  await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/gabriel232ch',
  );

  for (const pdfPath of ['/resume/Gabriel-Chen-Resume-EN.pdf', '/resume/Gabriel-Chen-Resume-ZH.pdf']) {
    const res = await request.get(pdfPath);
    expect(res.status(), pdfPath).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
  }
});

test('Case detail pages render executive briefs, decision protocols, and theme tokens', async ({ page }) => {
  const themes = {
    light: { background: 'rgb(248, 247, 243)', ink: 'rgb(33, 30, 32)' },
    dark: { background: 'rgb(23, 22, 23)', ink: 'rgb(247, 244, 234)' },
  } as const;

  for (const [theme, colors] of Object.entries(themes)) {
    await page.goto('/work/olist-marketplace-analysis/');
    await page.evaluate((selectedTheme) => localStorage.setItem('theme', selectedTheme), theme);
    await page.reload();
    await expect(page.locator('.olist-report')).toBeVisible();
    await expect(page.locator('body')).toHaveCSS('background-color', colors.background);
    await expect(page.locator('body')).toHaveCSS('color', colors.ink);
    await expect(page.locator('.report-brief')).toBeVisible();
    await expect(page.locator('.report-protocol')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Original research snapshot ↗', includeHidden: true })).toHaveAttribute(
      'href',
      'https://github.com/gabriel232ch/olist-marketplace-analytics/tree/84819c37b79ab7fcf7982e2f7063124432fee0cc',
    );

    await page.goto('/work/luxury-handbag-pricing-architecture/');
    await expect(page.locator('.report-brief')).toBeVisible();
    await expect(page.locator('.report-protocol')).toBeVisible();
    await expect(page.locator('#sources')).toContainText('(ZH)');

    await page.goto('/work/why-some-people-choose-smaller-companies/');
    await page.evaluate((selectedTheme) => localStorage.setItem('theme', selectedTheme), theme);
    await page.reload();
    const inquiryPage = page.locator('.inquiry-page');
    await expect(inquiryPage).toHaveCSS('background-color', colors.background);
    await expect(inquiryPage).toHaveCSS('color', colors.ink);
    await expect(page.locator('.inquiry-brief')).toBeVisible();
    await expect(page.locator('#evaluation')).toContainText('12 prompts across five platforms');
    await expect(page.locator('body')).not.toContainText('[employer]');
    await expect(page.locator('body')).not.toContainText('[employer]');
  }
});

test('mobile Chanel recovery chart stays within the viewport', async ({ page }) => {
  await page.goto('/#chanel');
  await page.locator('#chanel .study-extra > summary').click();
  const portrait = page.locator('[data-recovery-portrait]');
  for (const width of [375, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await portrait.scrollIntoViewIfNeeded();
    const bounds = await portrait.locator('svg').boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
    await expect(portrait.getByRole('button', { name: 'Free cash flow', exact: true })).toBeVisible();
  }
});

test('Home core narrative remains readable with JavaScript disabled', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Building AI products' })).toBeVisible();
    await expect(page.locator('[data-home-capabilities]')).toBeVisible();
    await expect(page.locator('[data-home-chapter="olist"]')).toBeVisible();
    await expect(page.locator('[data-home-chapter="chanel"]')).toBeVisible();
    await expect(page.locator('[data-home-chapter="smaller-companies"]')).toBeVisible();
    await expect(page.locator('[data-home-contact]')).toBeVisible();
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('[data-home-closing]')).toBeVisible();
  } finally {
    await context.close();
  }
});

test('Home has no viewport overflows', async ({ page }) => {
  await page.goto('/');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => {
    document.querySelectorAll('details').forEach(node => { node.open = true; });
  });
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow, `overflow at ${width}px`).toBe(false);
  }
});

test('smaller-company research link can be reached with a keyboard', async ({ page }) => {
  await page.goto('/#research');
  const select = page.locator('.research-top a[href="#smaller-companies"]');
  await select.focus();
  await page.keyboard.press('Enter');
  const link = page.locator('#smaller-companies a.read');

  const focusableCount = await page.locator('a[href], button, input, summary').count();
  for (let tab = 0; tab < focusableCount + 2; tab += 1) {
    if (await link.evaluate((element) => element === document.activeElement)) break;
    await page.keyboard.press('Tab');
  }

  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/why-some-people-choose-smaller-companies\/$/);
});

test('the YUYE example distinguishes spending from moving money without a server', async ({ page, context }) => {
  await page.goto('/#yuye');
  const demo = page.locator('[data-demo]');
  await expect(demo).toBeVisible();
  const writes: string[] = [];
  page.on('request', request => { if (request.method() !== 'GET') writes.push(request.method()); });
  await context.setOffline(true);
  try {
    await demo.click();
    await expect(page.locator('.draft')).toContainText('€3.50 spent');
    await demo.click();
    await expect(page.locator('.entry')).toContainText('Transfer');
    await expect(page.locator('.entry')).toContainText('$50.00');
    await demo.click();
    await expect(page.locator('.draft')).toContainText('Spending unchanged');
    await demo.click();
    await expect(page.locator('.entry')).toContainText('Coffee');
    expect(writes).toEqual([]);
  } finally {
    await context.setOffline(false);
  }
});

test('each study opens individually and returns to the selected study', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#research');
  for (const id of ['chanel', 'smaller-companies', 'olist']) {
    await page.locator('.research-top a[href="#' + id + '"]').click();
    await expect(page.locator('.study:visible')).toHaveCount(1);
    await page.locator('#' + id + ' .read').click();
    await page.getByRole('link', {name: '← Back to work', exact: true}).first().click();
    await expect(page.locator('.study:visible')).toHaveAttribute('id', id);
    await expect(page.locator('.research-top')).toBeInViewport();
  }
});
