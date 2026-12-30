import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('English and Chinese locale homepages render with matching document languages', async ({ page }) => {
  for (const [path, language, heading] of [
    ['/en', 'en', 'Build software around how customers work.'],
    ['/zh', 'zh', '围绕客户的实际工作方式构建软件。'],
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', language);
    await expect(page.locator('h1')).toContainText(heading);
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('lesson has breadcrumbs, current chapter navigation, and a working locale switch', async ({ page }) => {
  await page.goto('/en/learn/introduction/what-is-fde');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toContainText('Introduction to FDE');
  const chapters = page.getByRole('navigation', { name: 'Learning chapters' });
  if ((page.viewportSize()?.width ?? 1280) <= 800) await chapters.locator('summary').first().click();
  await expect(chapters.getByRole('link', { name: /What Is a Forward Deployed Engineer/ })).toHaveAttribute('aria-current', 'page');
  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole('button', { name: 'Open menu', exact: true }).click();
  }
  await page.getByRole('link', { name: '中文' }).click();
  await expect(page).toHaveURL(/\/zh\/learn\/introduction\/what-is-fde$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh');
  await expect(page.locator('h1')).toContainText('什么是前线部署工程师');
});

test('lesson remains readable with JavaScript disabled', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/en/learn/introduction/what-is-fde');
  await expect(page.locator('main article')).toContainText('A Forward Deployed Engineer (FDE) works with that operator');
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
    if (!destination || destination.startsWith('http')) continue;
    const response = await page.request.get(destination);
    expect(response.ok(), `${destination} returned ${response.status()}`).toBeTruthy();
  }
  await page.goto('/en/learn');
  await page.keyboard.press('Tab');
  await expect(page.locator('a[href="#main-content"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'FDE Academy' }).first()).toBeFocused();
});

test('localized home and lesson pass automated accessibility checks', async ({ page }) => {
  for (const path of ['/en', '/zh', '/en/learn/introduction/what-is-fde', '/zh/learn/introduction/what-is-fde']) {
    await page.goto(path);
    const result = await new AxeBuilder({ page }).disableRules(['heading-order']).analyze();
    expect(result.violations, `${path}: ${result.violations.map((item) => item.id).join(', ')}`).toEqual([]);
  }
});
