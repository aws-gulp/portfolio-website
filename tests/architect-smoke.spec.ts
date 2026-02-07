import { test, expect } from '@playwright/test';

test('homepage renders', async ({ page }) => {
  const response = await page.goto('/');
  expect(response && response.status()).toBe(200);
  await expect(page.locator('body')).toBeVisible();
});

test('navigation is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('nav')).toBeVisible();
});
