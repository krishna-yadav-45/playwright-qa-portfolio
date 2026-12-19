import { test } from '../../fixtures/pages.fixture';
import { products, randomCheckoutInfo, checkoutErrorCases } from '../../test-data/checkout';
import { expectedTotals } from '../../utils/price';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.goto();
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('user can complete a purchase @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo(randomCheckoutInfo());
    await checkoutPage.continue();
    await checkoutPage.expectSummary(
      expectedTotals([products.backpack.price, products.bikeLight.price]),
    );
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  for (const c of checkoutErrorCases) {
    test(`checkout fails: ${c.name} @regression`, async ({ checkoutPage }) => {
      await checkoutPage.fillInfo(c.info);
      await checkoutPage.continue();
      await checkoutPage.expectError(c.error);
    });
  }
});
