import { test } from '../../fixtures/pages.fixture';
import { validUser, negativeLoginCases } from '../../test-data/users';
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid user can login @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(validUser.username, validUser.password);
    await inventoryPage.expectLoaded();
  });

  test('user can logout @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(validUser.username, validUser.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();
    await loginPage.expectLoginFormVisible();
  });

  for (const c of negativeLoginCases) {
    test(`login fails: ${c.name} @regression`, async ({ loginPage }) => {
      await loginPage.login(c.username, c.password);
      await loginPage.expectError(c.error);
    });
  }
});
