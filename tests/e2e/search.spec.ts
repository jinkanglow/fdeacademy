import { test, expect } from '@playwright/test';

test('search page initializes the Pagefind interface', async ({ page }) => {
  await page.goto('/search');
  const input = page.locator('.pagefind-ui__search-input');
  await expect(input).toBeVisible();
  await input.fill('domain modeling');
  await expect(page.locator('.pagefind-ui__result').first()).toBeVisible();
});

test('keyboard shortcut opens the search dialog', async ({ page }) => {
  await page.goto('/en');
  await page.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true })));
  await expect(page.getByRole('dialog', { name: 'Search FDE Academy' })).toBeVisible();
  await expect(page.getByRole('searchbox', { name: 'Search terms' })).toBeFocused();
});
