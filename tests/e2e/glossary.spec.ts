import { test, expect } from '@playwright/test';

test('glossary terms have anchors and article backlinks', async ({ page }) => {
  await page.goto('/glossary');
  await expect(page.locator('[data-testid="glossary-term"]').first()).toBeVisible();
  await expect(page.locator('[data-testid="glossary-backlink"]').first()).toBeVisible();
});

test('homepage track cards link to the corresponding track pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-testid="track-card"]')).toHaveCount(5);
  await page.locator('[data-testid="track-card"]').first().click();
  await expect(page.locator('h1')).toContainText('Business Understanding');
});
