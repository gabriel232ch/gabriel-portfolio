import { expect, test } from '@playwright/test';

test('Home leads from Gabriel to the three studies and personal sections', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Gabriel Chen' })).toBeVisible();
  await expect(page.locator('.fan img')).toHaveCount(5);
  await expect(page.locator('.masthead nav a')).toHaveText(['Work', 'About', 'Now', 'Contact']);
  await expect(page.locator('.jump')).toHaveAttribute('href', '#work');
  await page.locator('.jump').click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('#olist-title')).toBeInViewport();
  expect(await page.locator('main > [id], #work > section').evaluateAll(nodes =>
    nodes.map(n => n.id))).toEqual(['work', 'olist', 'chanel', 'smaller-companies', 'capabilities', 'about', 'contact']);
  await expect(page.locator('#work .read')).toHaveCount(3);
  await expect(page.locator('.study-extra[open]')).toHaveCount(0);
});

test('the receipt changes with the sample, including a minority before delivery', async ({ page }) => {
  await page.goto('/#work');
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

test('Now keeps personal moments and keyboard navigation returns to the photograph', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#about');
  await expect(page.locator('[data-personal-snapshot]')).toHaveCount(2);
  await expect(page.locator('[data-personal-moment]')).toHaveCount(9);
  await expect(page.locator('[data-now-item]')).toHaveCount(4);
  const first = page.locator('#about .snapshot').first();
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
});

test('Capabilities and Contact sections surface stack, experience, and direct links', async ({ page, request }) => {
  await page.goto('/');

  const capabilities = page.locator('[data-home-capabilities]');
  await expect(capabilities).toBeVisible();
  await expect(capabilities).toContainText('PostgreSQL / SQL');
  await expect(capabilities).toContainText('Tableau');
  await expect(capabilities).toContainText('AI Agent Workflows');
  await expect(capabilities).toContainText('Samsung');
  await expect(capabilities).toContainText('YUYE');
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
    light: { background: 'rgb(255, 255, 255)', ink: 'rgb(16, 17, 22)' },
    dark: { background: 'rgb(16, 18, 23)', ink: 'rgb(246, 247, 251)' },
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
  await page.goto('/');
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
    await expect(page.getByRole('heading', { level: 1, name: 'Gabriel Chen' })).toBeVisible();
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
  await page.goto('/');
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
