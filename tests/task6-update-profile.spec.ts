import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';
import { ApiHelper } from '../utils/apiHelper';
import userData from '../test-data/user.json';

test.describe('Task 6: Profile Update & API Cleanup', () => {
  let loginPage: LoginPage;
  let profilePage: ProfilePage;
  let apiHelper: ApiHelper;
  let authToken: string;

  test.beforeEach(async ({ page, request }) => {
    loginPage = new LoginPage(page);
    profilePage = new ProfilePage(page);
    apiHelper = new ApiHelper(request);

    // Retrieve Auth token via API for post-test cleanup
    authToken = await apiHelper.getAuthToken(
      userData.validUser.username,
      userData.validUser.password
    );

    await loginPage.goto();
    page.on('response', async (r) => {
      if (r.url().includes('/api/')) {
        let b = '';
        try { b = await r.text(); } catch {}
        console.log('DEBUG resp', r.request().method(), r.url(), r.status(), b.slice(0,200));
      }
    });
    page.on('console', (msg) => console.log('DEBUG console', msg.type(), msg.text()));
    page.on('pageerror', (err) => console.log('DEBUG pageerror', err.message));
    await loginPage.login(userData.validUser.username, userData.validUser.password);
    await page.waitForTimeout(1000);
    console.log('DEBUG after login url:', page.url());
    console.log('DEBUG body text:', await page.locator('body').innerText());
  });

  test('Advanced — Update Full Name, then clean up via the API', async ({ page }) => {
    await profilePage.goto();
    console.log('DEBUG after profile goto url:', page.url());
    await profilePage.updateFullName(userData.validUser.updatedName);
    await profilePage.verifyFullName(userData.validUser.updatedName);
  });

  test.afterEach(async () => {
    // API Cleanup: Revert full name back to default
    await apiHelper.resetFullName(authToken, userData.validUser.originalName);
  });
});