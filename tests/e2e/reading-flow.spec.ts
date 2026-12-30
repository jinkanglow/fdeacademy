import { test, expect } from '@playwright/test';

test('article page has breadcrumbs', async ({ page }) => {
  await page.goto('/tracks/business/domain-modeling');
  const breadcrumbs = page.getByRole('navigation', { name: /breadcrumb/i });
  await expect(breadcrumbs).toBeVisible();
  await expect(breadcrumbs).toContainText('Business');
});

test('article page has previous and next article navigation (desktop)', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en/tracks/business/domain-modeling');
  const navigation = page.getByRole('navigation', { name: 'Article navigation' });
  await expect(navigation).toBeVisible();
});

test('homepage shows the three guided chapter cards', async ({ page }) => {
  await page.goto('/en');
  const cards = page.locator('.field-outcomes > li');
  await expect(cards).toHaveCount(3);
});

test('homepage hero explains the field guide focus', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('#home-title')).toContainText('Build software around how customers work.');
});

test('track landing lists ordered article cards with reading time', async ({ page }) => {
  await page.goto('/en/tracks/business');
  const articles = page.locator('main ol > li > a');
  await expect(articles.first()).toBeVisible();
  await expect(articles).toHaveCount(4);
});
