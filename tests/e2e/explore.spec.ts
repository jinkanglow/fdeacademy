import { test, expect } from '@playwright/test';

test('explore page shows lesson cards', async ({ page }) => {
  await page.goto('/en/explore');
  await expect(page.locator('[data-section]').first()).toBeVisible();
});

test('explore page filters by difficulty', async ({ page }) => {
  await page.goto('/en/explore');
  const allCards = await page.locator('[data-difficulty]').count();
  await page.getByRole('button', { name: 'Advanced' }).click();
  const visibleCards = await page.locator('[data-difficulty]:not(.hidden)').count();
  expect(visibleCards).toBeLessThan(allCards);
  expect(visibleCards).toBeGreaterThan(0);
});
