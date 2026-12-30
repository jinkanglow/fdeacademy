import { test, expect } from '@playwright/test';

test('glossary terms have anchors and article backlinks', async ({ page }) => {
  await page.goto('/en/glossary');
  await expect(page.locator('.locale-glossary dt').first()).toBeVisible();
  await expect(page.locator('.glossary-related a').first()).toBeVisible();
});

test('homepage shows the three chapter outcomes', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('.field-outcomes > li')).toHaveCount(3);
  await expect(page.locator('.field-outcomes > li').first()).toContainText('Understand the role');
});

test('homepage start learning link navigates to /en/start', async ({ page }) => {
  await page.goto('/en');
  await page.locator('.home-primary').click();
  await expect(page).toHaveURL(/\/en\/start$/);
});
