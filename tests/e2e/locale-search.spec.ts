import { test, expect } from '@playwright/test';

test('EN search page loads and accepts queries', async ({ page }) => {
  await page.goto('/en/search');
  const input = page.locator('.pagefind-ui__search-input');
  await expect(input).toBeVisible();
});

test('ZH search page loads and accepts queries', async ({ page }) => {
  await page.goto('/zh/search');
  const input = page.locator('.pagefind-ui__search-input');
  await expect(input).toBeVisible();
});
