import { expect, test } from '@playwright/test';

test('Home opens with Gabriel identity and remote analytics positioning', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'WORK', exact: true })).toHaveAttribute('href', '#work');
  await expect(page.getByRole('link', { name: 'CAPABILITIES', exact: true })).toHaveAttribute('href', '#capabilities');
  await expect(page.getByRole('link', { name: 'CONTACT', exact: true })).toHaveAttribute('href', '#contact');
  await expect(page.getByRole('link', { name: 'NOW', exact: true })).toHaveAttribute('href', '#about');
  await expect(page.getByRole('heading', { level: 1, name: 'Gabriel Chen' })).toBeVisible();
  await expect(page.locator('[data-signature-reveal] svg')).toHaveCount(1);
  await expect(page.getByText(
    'I like following questions until they become clearer — and building things that help me think better.',
  )).toBeVisible();
  await expect(page.locator('.cover-label')).toHaveText('DATA & COMMERCIAL ANALYST · AI WORKFLOWS · EN / ZH');
  await expect(page.locator('.home-hero__actions a[href="#contact"]')).toBeVisible();
  await expect(page.locator('.folio-number')).toHaveCount(0);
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
  await expect(contact.getByRole('link', { name: 'Resume PDF (EN) ↓' })).toHaveAttribute(
    'href',
    '/resume/Gabriel-Chen-Resume-EN.pdf',
  );
  await expect(contact.getByRole('link', { name: 'Resume PDF (ZH) ↓' })).toHaveAttribute(
    'href',
    '/resume/Gabriel-Chen-Resume-ZH.pdf',
  );
  await expect(contact.getByRole('link', { name: 'LinkedIn ↗' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/wentao-chen-476155367',
  );
  await expect(contact.getByRole('link', { name: 'GitHub ↗' })).toHaveAttribute(
    'href',
    'https://github.com/gabriel232ch',
  );

  for (const pdfPath of ['/resume/Gabriel-Chen-Resume-EN.pdf', '/resume/Gabriel-Chen-Resume-ZH.pdf']) {
    const res = await request.get(pdfPath);
    expect(res.status(), pdfPath).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
  }
});

test('Chanel preserves the operating-recovery narrative and evidence boundaries', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const chanel = page.locator('[data-home-chapter="chanel"]');

  await expect(chanel).toBeVisible();
  await expect(chanel.getByRole('heading', {
    level: 2,
    name: 'Luxury Was Slowing. Why Did Chanel Look Different?',
  })).toBeVisible();
  await expect(chanel.locator('.chanel-chapter__visible')).toBeVisible();
  await expect(chanel.getByRole('heading', { name: 'What actually recovered?' })).toBeVisible();
  await expect(chanel.locator('.chanel-chapter__turn')).toBeVisible();
  await expect(chanel.getByRole('heading', { name: 'Where did revenue return?' })).toBeVisible();
  await expect(chanel.locator('[data-recovery-portrait]')).toBeVisible();
  await expect(chanel.locator('.chanel-chapter__current')).toBeVisible();
  await expect(chanel.locator('.recovery-portrait__value')).toHaveText(['97.6', '73.5', '70.5']);
  await expect(chanel.getByRole('link', { name: 'Values & sources ↗' })).toHaveAttribute(
    'href', '/work/luxury-handbag-pricing-architecture/#performance',
  );
  await expect(chanel.getByRole('link', { name: 'Explore the research →' })).toHaveAttribute(
    'href',
    '/work/luxury-handbag-pricing-architecture/',
  );
});

test('Home typography uses Baskerville body, DM Sans metrics, and editorial display', async ({ page }) => {
  await page.goto('/');

  const narrativeStyles = await page.locator('.body-copy:not(.chanel-chapter__return .body-copy)').evaluateAll((nodes) =>
    nodes.map((node) => {
      const style = getComputedStyle(node);
      return {
        family: style.fontFamily,
        weight: style.fontWeight,
        size: Number.parseFloat(style.fontSize),
        lineHeight: Number.parseFloat(style.lineHeight),
      };
    }),
  );

  expect(narrativeStyles.length).toBeGreaterThan(0);
  expect(narrativeStyles.every((style) => style.family.includes('Baskerville'))).toBe(true);
  expect(narrativeStyles.every((style) => style.weight === '400')).toBe(true);
  expect(narrativeStyles.every((style) => style.size >= 20 && style.size <= 22)).toBe(true);
  expect(narrativeStyles.every((style) => style.lineHeight / style.size >= 1.5)).toBe(true);

  await expect(page.locator('.chanel-chapter__opening h2')).toHaveCSS(
    'font-family',
    /Cormorant Garamond Variable/,
  );

  const majorMetrics = await page.locator(
    '.olist-chapter__tension strong',
  ).evaluateAll((nodes) => nodes.map((node) => {
    const style = getComputedStyle(node);
    return {
      family: style.fontFamily,
      weight: style.fontWeight,
      featureSettings: style.fontFeatureSettings,
      variant: style.fontVariantNumeric,
      letterSpacing: style.letterSpacing,
      lineHeight: style.lineHeight,
    };
  }));

  expect(majorMetrics.length).toBeGreaterThan(0);
  expect(majorMetrics.every((style) => style.family.includes('DM Sans Variable'))).toBe(true);
  expect(majorMetrics.every((style) => style.weight === '400')).toBe(true);
  expect(majorMetrics.every((style) => style.featureSettings.includes('lnum'))).toBe(true);
  expect(majorMetrics.every((style) => style.variant.includes('lining-nums'))).toBe(true);
  expect(majorMetrics.every((style) => style.variant.includes('proportional-nums'))).toBe(true);
  expect(majorMetrics.every((style) => style.letterSpacing !== 'normal')).toBe(true);
});

test('Olist leads the work section with decision-focused diagnostics', async ({ page }) => {
  await page.goto('/');
  const olist = page.locator('[data-home-chapter="olist"]');

  await expect(olist.getByText('POSTGRESQL · PYTHON · TABLEAU · POWER BI')).toBeVisible();
  await expect(olist.getByRole('heading', {
    level: 2,
    name: 'SQL Wasn’t the Hard Part. Knowing What to Ask Was.',
  })).toBeVisible();
  await expect(olist.getByText('For orders that arrived at least eight days late, 1,678 of 1,723 selected reviews came in before delivery (97.39%).')).toBeVisible();
  await expect(olist.locator('[data-olist-data-map]')).toBeVisible();
  await expect(olist.locator('[data-olist-tension]')).toContainText('R$2.99M');
  await expect(olist.locator('[data-olist-tension]')).toContainText('R$7.22M');
  await expect(olist.locator('[data-olist-tension]')).toContainText('96.50%');
  await expect(olist.locator('[data-olist-tension]')).toContainText('92.27%');
  await expect(olist.getByRole('link', { name: 'Explore the analysis →' })).toHaveAttribute(
    'href',
    '/work/olist-marketplace-analysis/',
  );
});

test('smaller-company chapter highlights AI workflows while protecting employer details', async ({ page }) => {
  await page.goto('/');
  const inquiry = page.locator('[data-home-chapter="smaller-companies"]');

  await expect(inquiry.getByRole('heading', {
    level: 2,
    name: 'Why Do Some People Choose Smaller Companies?',
  })).toBeVisible();
  await expect(inquiry).toContainText('a quantitative investment firm');
  await expect(inquiry).toContainText('From ad-hoc inquiry to reusable AI workflows.');
  await expect(inquiry.getByRole('link', { name: 'Explore the research & workflows →' })).toHaveAttribute(
    'href',
    '/work/why-some-people-choose-smaller-companies/',
  );
  await expect(inquiry).not.toContainText('[employer]');
  await expect(inquiry).not.toContainText('[employer]');
});

test('Case detail pages render executive briefs, decision protocols, and theme tokens', async ({ page }) => {
  const themes = {
    light: { background: 'rgb(248, 246, 238)', ink: 'rgb(19, 46, 43)' },
    dark: { background: 'rgb(11, 27, 33)', ink: 'rgb(244, 242, 232)' },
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

test('Now preserves the human life section after Contact and ends warmly', async ({ page }) => {
  await page.goto('/');
  const now = page.locator('#about');

  await expect(now.locator('[data-now-item]')).toHaveCount(4);
  await expect(now).toContainText('Learning');
  await expect(now).toContainText('Italian');
  await expect(now).toContainText('Playing');
  await expect(now).toContainText('Baldur’s Gate 3');
  await expect(now.locator('[data-personal-snapshot]')).toHaveCount(2);

  const closing = page.locator('[data-home-closing]');
  await expect(closing).toContainText('I’ll keep adding things here as I go.');
  await expect(closing.getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    'mailto:gabrielchen060@gmail.com',
  );
  await expect(closing.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/wentao-chen-476155367',
  );
  await expect(closing.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/gabriel232ch',
  );
});

test('Home preserves the analytics-first landmark order', async ({ page }) => {
  await page.goto('/');

  const landmarks = page.locator('main > header, main > section, main > footer');
  await expect(landmarks).toHaveCount(10);
  await expect(landmarks.nth(0)).toHaveClass(/home-navigation/);
  await expect(landmarks.nth(1)).toHaveClass(/home-hero/);
  await expect(landmarks.nth(2)).toHaveId('work');
  await expect(landmarks.nth(3)).toHaveAttribute('data-home-chapter', 'olist');
  await expect(landmarks.nth(4)).toHaveAttribute('data-home-chapter', 'chanel');
  await expect(landmarks.nth(5)).toHaveAttribute('data-home-chapter', 'smaller-companies');
  await expect(landmarks.nth(6)).toHaveAttribute('data-home-capabilities', '');
  await expect(landmarks.nth(7)).toHaveAttribute('data-home-contact', '');
  await expect(landmarks.nth(8)).toHaveId('about');
  await expect(landmarks.nth(9)).toHaveAttribute('data-home-closing', '');

  const slugs = await page.locator('[data-work-slug]').evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute('data-work-slug')),
  );
  expect(slugs.slice(0, 3)).toEqual([
    'olist-marketplace-analysis',
    'luxury-handbag-pricing-architecture',
    'competitive-positioning-against-giants',
  ]);
});

test('mobile Chanel recovery chart stays within the viewport', async ({ page }) => {
  await page.goto('/');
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
  const link = page.getByRole('link', { name: 'Explore the research & workflows →' });

  const focusableCount = await page.locator('a[href], button, input, summary').count();
  for (let tab = 0; tab < focusableCount + 2; tab += 1) {
    if (await link.evaluate((element) => element === document.activeElement)) break;
    await page.keyboard.press('Tab');
  }

  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/why-some-people-choose-smaller-companies\/$/);
});
