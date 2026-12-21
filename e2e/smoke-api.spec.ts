import { test, expect } from '@playwright/test';

test('should render real catalog data from live API in React app', async ({ page }) => {
  await page.goto('/characters?page=1');
  await page.waitForTimeout(2000);
  const firstCharacter = page.getByText('Rick Sanchez');
  await expect(firstCharacter).toBeVisible();

  await expect(page.locator('.catalog__loader')).toBeHidden();
});
