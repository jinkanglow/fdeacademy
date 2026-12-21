import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 375, height: 812 } });
test.describe.configure({ retries: 0 });

async function waitForMenuScript(page: import('@playwright/test').Page) {
  await page.waitForFunction(() => {
    const btn = document.getElementById('mobile-menu-button');
    return btn?.getAttribute('aria-controls') === 'mobile-menu';
  });
}

test('mobile: hamburger menu opens and shows nav links', async ({ page }) => {
  await page.goto('/');
  await waitForMenuScript(page);
  const hamburger = page.getByRole('button', { name: /menu/i });
  await expect(hamburger).toBeVisible();
  await hamburger.click();
  await expect(page.getByRole('link', { name: /Glossary/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /About/i })).toBeVisible();
});

test('mobile: menu closes on Escape', async ({ page }) => {
  await page.goto('/');
  await waitForMenuScript(page);
  await page.getByRole('button', { name: /menu/i }).click();
  await expect(page.getByRole('link', { name: /Glossary/i })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('link', { name: /Glossary/i })).not.toBeVisible();
});
