import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import userData from '../test-data/user.json';

test.describe('Task 2: Cart Verification', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(userData.validUser.username, userData.validUser.password);
  });

  test('Add a single product to cart — verify quantity & cart page', async () => {
    const productName = 'Áo thun nam';

    await productsPage.addProductToCart(productName);
    await productsPage.goToCart();
    await cartPage.verifyItemAndQuantity(productName, 1);
  });
});