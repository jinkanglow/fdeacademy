import { test, expect } from '@playwright/test';

test('EN glossary shows terms with Chinese annotations', async ({ page }) => {
  await page.goto('/en/glossary');
  await expect(page.locator('dt').first()).toBeVisible();
  const text = await page.locator('dl').textContent();
  expect(text).toMatch(/[\u4e00-\u9fff]/);
});

test('ZH glossary shows Chinese terms', async ({ page }) => {
  await page.goto('/zh/glossary');
  const firstTerm = page.locator('dt').first();
  await expect(firstTerm).toBeVisible();
  const text = await firstTerm.textContent();
  expect(text).toMatch(/[\u4e00-\u9fff]/);
});

test('glossary alphabetical nav exists', async ({ page }) => {
  await page.goto('/en/glossary');
  await expect(page.locator('nav[aria-label="Alphabetical index"]')).toBeVisible();
});
