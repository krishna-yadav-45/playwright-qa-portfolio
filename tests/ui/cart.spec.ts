import { test } from '../../fixtures/pages.fixture';
import { products } from '../../test-data/checkout';

test.describe('Cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  test('adding one item updates cart badge @smoke', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.expectCartCount(1);
  });

  test('cart page lists all added items @regression', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.bikeLight.name);
    await inventoryPage.expectCartCount(2);
    await inventoryPage.openCart();
    await cartPage.expectItems([products.backpack.name, products.bikeLight.name]);
  });

  test('removing item on inventory page clears badge @regression', async ({ inventoryPage }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.removeFromCart(products.backpack.name);
    await inventoryPage.expectCartCount(0);
  });

  test('removing item on cart page updates the list @regression', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.addToCart(products.boltShirt.name);
    await inventoryPage.openCart();
    await cartPage.remove(products.backpack.name);
    await cartPage.expectItems([products.boltShirt.name]);
  });
});
