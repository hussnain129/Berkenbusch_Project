import { test, expect, Page } from '@playwright/test';
import { ProfilePage } from '../src/pages/profile-page';
import { LoginPage } from '../src/pages/login-page';
import { testUsers } from '../src/data/test-data';

const BASE_URL = process.env.BASE_URL || 'https://staging.gisfrontend.outscalers.com/login';

test.describe('Profile Page Tests', () => {
  const { username, password } = testUsers.admin;
  let page: Page;
  let profilePage: ProfilePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    profilePage = new ProfilePage(page);
    loginPage = new LoginPage(page);

    await loginPage.clickAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
  });

  test('Change Profile Information', async () => {
    await profilePage.navigateToProfileTab();
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/users');
    await profilePage.enterFirstName('John');
    await profilePage.enterLastName('Doe');
    await profilePage.enterEmail(username);
    await profilePage.clickSaveButton();
    await page.pause();
  });

  test('Change Password', async () => {
    await profilePage.navigateToProfileTab();
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/users');
    await profilePage.navigateToPasswordTab();
    await profilePage.enterCurrentPassword(password);
    await profilePage.enterNewPassword(password);
    await profilePage.enterConfirmNewPassword(password);
    await profilePage.clickUpdatePasswordButton();
    await page.pause();
  });

});
