import { test as setup } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { validUser } from '../../test-data/users';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(validUser.username, validUser.password);
  await new InventoryPage(page).expectLoaded();
  await page.context().storageState({ path: '.auth/user.json' });
});
