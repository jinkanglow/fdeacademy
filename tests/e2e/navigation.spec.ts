import { test, expect } from '@playwright/test';

test('header contains logo linking to homepage', async ({ page }) => {
  await page.goto('/');
  const logo = page.getByRole('link', { name: /FDE Academy/i });
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('href', '/en');
});

test('header contains Glossary, About links (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('banner').getByRole('link', { name: /Glossary/i })).toBeVisible();
  await expect(page.getByRole('banner').getByRole('link', { name: /About/i })).toBeVisible();
});

test('page has skip-to-content link', async ({ page }) => {
  await page.goto('/');
  const skip = page.locator('a[href="#main-content"]');
  await expect(skip).toBeAttached();
});
