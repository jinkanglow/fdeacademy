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
