import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('English and Chinese locale homepages render with matching document languages', async ({ page }) => {
  for (const [path, language, heading] of [
    ['/en', 'en', 'Engineering that starts with the real problem.'],
    ['/zh', 'zh', '从真实问题出发的工程实践。'],
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1')).toContainText(heading);
    await expect(page.getByRole('link', { name: /Start here|从这里开始/, exact: false }).first()).toBeVisible();
  }
});

test('lesson has breadcrumbs, current chapter navigation, and a working locale switch', async ({ page }) => {
  await page.goto('/en/learn/introduction/what-is-fde');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Introduction to FDE');
  await expect(page.getByRole('navigation', { name: 'Learning chapters' }).getByRole('link', { name: /Introduction to FDE/ })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: '中文' }).click();
  await expect(page).toHaveURL(/\/zh\/learn\/introduction\/what-is-fde$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh');
  await expect(page.locator('h1')).toContainText('什么是前线部署工程师');
});

test('lesson remains readable with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/learn/introduction/what-is-fde');
  await expect(page.locator('main article')).toContainText('works closely with a customer');
  await expect(page.getByRole('navigation', { name: 'Learning chapters' })).toBeVisible();
  await context.close();
});

test('mobile lesson has no horizontal overflow and keeps chapter navigation available', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/en/learn/introduction/what-is-fde');
  await expect(page.getByRole('navigation', { name: 'Learning chapters' })).toBeVisible();
  const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test('locale navigation links resolve and keyboard focus starts at the skip link', async ({ page }) => {
  await page.goto('/en');
  const links = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link');
  const destinations = await links.evaluateAll((items) => items.map((item) => (item as HTMLAnchorElement).getAttribute('href')));
  for (const destination of destinations) {
    const response = await page.request.get(destination!);
    expect(response.ok(), `${destination} returned ${response.status()}`).toBeTruthy();
  }
  await page.goto('/en/learn');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.locale-brand')).toBeFocused();
});

test('localized home and lesson pass automated accessibility checks', async ({ page }) => {
  for (const path of ['/en', '/zh', '/en/learn/introduction/what-is-fde', '/zh/learn/introduction/what-is-fde']) {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).analyze();
    expect(result.violations, `${path}: ${result.violations.map((item) => item.id).join(', ')}`).toEqual([]);
  }
});
