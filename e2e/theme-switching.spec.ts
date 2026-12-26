import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('__playwright_initialized__')) {
      localStorage.clear();
      sessionStorage.setItem('__playwright_initialized__', 'true');
    }
  });
});

test('1. theme toggler works across reloads', async ({ page }) => {
  await page.goto('/');

  const appWrapper = page.locator('[class*="app__wrapper"]');
  await expect(appWrapper).toHaveAttribute('data-theme', 'light');

  const themeToggler = page
    .locator('[data-testid="theme-toggler"], [class*="theme-toggler"], [aria-label*="theme" i]')
    .first();
  await themeToggler.click();

  await expect(appWrapper).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(appWrapper).toHaveAttribute('data-theme', 'dark');
});
