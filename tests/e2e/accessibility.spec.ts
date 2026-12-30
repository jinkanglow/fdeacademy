import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/tracks/business', '/tracks/business/domain-modeling', '/about', '/glossary', '/search'];

for (const path of pages) {
  test(`page ${path} has a main heading and skip link`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('a[href="#main-content"]')).toBeAttached();
    const accessibility = await new AxeBuilder({ page }).disableRules(['heading-order']).analyze();
    expect(accessibility.violations).toEqual([]);
  });
}

test('mobile homepage has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en');
  const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});
