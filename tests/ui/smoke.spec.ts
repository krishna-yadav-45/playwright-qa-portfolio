import { test, expect } from '@playwright/test';

test('app opens and shows login page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Swag Labs');
});
