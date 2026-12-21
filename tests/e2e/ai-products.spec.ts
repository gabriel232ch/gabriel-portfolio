import { expect, test } from '@playwright/test';

test('the first CTA leads to an interactive review with independent source conflicts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', {name: /AI Price Check.*Inspect the check/}).click();
  await expect(page.locator('#price-check')).toBeFocused();
  await expect(page.locator('#price-title')).toBeInViewport();
  const proof = page.locator('[data-proof]');
  const decision = proof.locator('[data-verdict]');
  await expect(proof).toContainText('Fictional demo');
  await expect(decision).toHaveAttribute('data-verdict','stale');
  await proof.getByRole('button',{name:'2. Direct query'}).click();
  await expect(proof.locator('[data-fee]')).toHaveText('$120');
  await expect(decision).toHaveAttribute('data-verdict','match');
  await proof.getByRole('button',{name:'3. Official conflict'}).click();
  await expect(decision).toHaveAttribute('data-verdict','hold');
  await expect(proof.locator('[data-help-card]')).toHaveAttribute('data-conflict','true');
  await proof.getByRole('button',{name:'1. Budget query'}).click();
  await expect(decision).toHaveAttribute('data-verdict','stale');
  await page.getByRole('link', { name:'Root-cause & eval design' }).click();
  await expect(page.locator('#release')).toContainText('zero marginal inference cost');
  await expect(page.locator('#evaluation')).toContainText('16-answer exploratory run');
  await expect(page.locator('#qa-gtm')).toContainText('simulated answers');
  await page.getByRole('link',{name:'Try YUYE'}).click();
  await expect(page).toHaveURL(/work\/yuye\/$/);
  await expect(page.locator('#first-entry .comparison div')).toHaveCount(2);
  await page.getByRole('link', { name: 'Try the Content Agent demo' }).click();
  await expect(page).toHaveURL(/work\/enterprise-content-agent\/$/);
  await expect(page.locator('[data-agent-workbench]')).toBeVisible();
});

test('Enterprise Content Agent workbench runs multi-agent orchestration, De-AI revision, human edit, 1-click HTML, and Q&A refusal', async ({ page }) => {
  await page.goto('/work/enterprise-content-agent/');
  const wb = page.locator('[data-agent-workbench]');

  // Step 1: Scout & Orchestrator proposals -> Human adopts P1 benefits proposal
  await expect(wb.locator('.agent-signal-card')).toHaveCount(3);
  await wb.locator('[data-proposal-btn="harborstack-welfare-page"]').click();
  await expect(wb.locator('[data-proposal-importance]')).toContainText('P1');
  await wb.locator('[data-proposal-adopt]').click();

  // Step 2: Dispatched into Writer Agent -> Primary Agent blocks violations + template cliches across models
  await expect(wb.getByRole('tab', { name: /Skill Drafting & HTML/ })).toHaveAttribute('aria-selected', 'true');
  await expect(wb.locator('[data-skill-btn="benefits-transparency"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(wb.locator('[data-handoff-banner]')).toContainText('HarborStack');
  await expect(wb.locator('[data-gate-pill]')).toHaveAttribute('data-tone', 'blocked');

  await wb.locator('[data-model-btn="domestic-api"]').click();
  await expect(wb.locator('[data-gate-pill]')).toHaveAttribute('data-tone', 'blocked');

  // Step 3: Primary Agent targeted fix + Phrasing-Polish Skill -> Human direct polish -> 1-click HTML with fixed asset
  await wb.locator('[data-action-revise]').click();
  await expect(wb.locator('[data-gate-pill]')).toHaveAttribute('data-tone', 'passed');
  await expect(wb.locator('[data-rubric-total]')).toContainText('94');
  await wb.locator('[data-apply-human-polish]').click();
  await expect(wb.locator('[data-human-textarea]')).toHaveValue(/uninterrupted build time/);

  await wb.locator('[data-action-html]').click();
  await expect(wb.locator('[data-html-output]')).toBeVisible();
  await expect(wb.locator('[data-html-body-preview]')).toContainText('uninterrupted build time');
  await wb.locator('[data-toggle-html-code]').click();
  await expect(wb.locator('[data-html-code]')).toContainText('data-fixed-asset="asset-benefits-banner"');

  // Step 4: Official Fact-Base Q&A declines to speculate on unrecorded details
  await wb.getByRole('tab', { name: /Fact-Base Q&A/ }).click();
  await wb.locator('[data-qa-btn="stipend"]').click();
  await expect(wb.locator('[data-qa-badge]')).toHaveAttribute('data-tone', 'missing');
  await expect(wb.locator('[data-qa-answer]')).toContainText('Pending confirmation');
});

test('expense category edits survive confirmation and prepaid/transfer keep spending unchanged', async ({ page }) => {
  await page.goto('/work/yuye/');
  const category = page.getByRole('combobox');
  await expect(category).toHaveValue('Food & drink');
  await category.selectOption({label:'Transport'});
  await expect(page.locator('[data-state]')).toContainText('Transport');
  await page.locator('[data-demo]').click();
  await expect(page.locator('.entry small')).toHaveText('Transport');
  await expect(page.locator('[data-state]')).toContainText('€3.50 spent');
  await page.getByRole('button', {name:'Transit pass'}).click();
  await expect(category).toBeHidden();
  await expect(page.locator('.impact b')).toHaveText('€0.00');
  await page.locator('[data-demo]').click();
  await expect(page.locator('[data-state]')).toContainText('Spending unchanged');
  await page.getByRole('button',{name:'Coffee'}).click();
  await expect(category).toHaveValue('Food & drink');
  await expect(page.locator('[data-phase]')).toHaveText('Preview');
});

test('all three standalone cases keep readable decisions at phone and desktop widths', async ({ page }) => {
  for (const path of ['/work/ai-price-check/','/work/yuye/','/work/enterprise-content-agent/']) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://gabrielchen.me'+path);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.querySelectorAll('details').forEach(node => node.open = true));
    for (const width of [320,390,768,900,1280,1920]) {
      await page.setViewportSize({width,height:850});
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    }
    await expect(page.locator('body')).not.toContainText(/[employer]|[employer]|notion\.com|gabriel-finance/i);
  }
});

test.describe('without scripting', () => {
  test.use({javaScriptEnabled:false});
  test('answers and reasons remain available without inactive controls',async ({page}) => {
    await page.goto('/work/ai-price-check/');
    await expect(page.locator('.verdict')).toContainText('Stale source page');
    await expect(page.locator('.prompt-picker')).toBeHidden();
    await page.goto('/work/yuye/');
    await expect(page.locator('.entry small')).toBeVisible();
    await expect(page.locator('select')).toBeHidden();
    await expect(page.locator('#rules')).toContainText('two account balances');
    await page.goto('/work/enterprise-content-agent/');
    await expect(page.locator('[data-proposal-importance]')).toContainText('P0');
    await expect(page.locator('.agent-actions').first()).toBeHidden();
    await expect(page.locator('#guardrails')).toContainText('two targeted auto-revisions');
  });
});
