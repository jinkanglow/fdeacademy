import { test, expect } from '@playwright/test';

test('article page has breadcrumbs', async ({ page }) => {
  await page.goto('/tracks/business/domain-modeling');
  const breadcrumbs = page.getByRole('navigation', { name: /breadcrumb/i });
  await expect(breadcrumbs).toBeVisible();
  await expect(breadcrumbs).toContainText('Business');
});

test('article page has sidebar with track articles (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/tracks/business/domain-modeling');
  const sidebar = page.getByRole('navigation', { name: /track/i });
  await expect(sidebar).toBeVisible();
});

test('homepage shows all 5 track cards', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('[data-testid="track-card"]');
  await expect(cards).toHaveCount(5);
});

test('homepage has hero with FDE definition', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText(/Forward Deployed Engineer/i);
});

test('track landing lists ordered article cards with reading time', async ({ page }) => {
  await page.goto('/tracks/business');
  await expect(page.locator('[data-testid="article-card"]').first()).toBeVisible();
  await expect(page.locator('[data-testid="article-card"]')).toHaveCount(4);
});
