import { expect, test } from '@playwright/test';

test('Home preserves the approved foundation metadata', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Gabriel Chen — AI Product Portfolio');
  await expect(page.getByRole('link', { name: 'Gabriel Chen, back to top' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://gabrielchen.me/');
});

test('unknown routes return the custom 404', async ({ page }) => {
  const response = await page.goto('/this-route-must-not-exist');

  expect(response?.status()).toBe(404);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('heading', { name: 'This page does not exist.' })).toBeVisible();
});
