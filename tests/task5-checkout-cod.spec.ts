import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import userData from '../test-data/user.json';
import checkoutData from '../test-data/checkout.json';

test.describe('Task 5: Checkout Process', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(userData.validUser.username, userData.validUser.password);
  });

  test('Checkout succeeds with valid receiver info (COD)', async () => {
    await productsPage.addProductToCart('Áo thun nam');
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillReceiverInfo(checkoutData.validReceiver);
    await checkoutPage.selectCOD();
    await checkoutPage.placeOrder();

    await checkoutPage.verifyCheckoutSuccess();
  });
});