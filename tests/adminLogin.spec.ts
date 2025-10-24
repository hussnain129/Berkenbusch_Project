import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login-page';
import { testUsers } from '../src/data/test-data';

const BASE_URL = process.env.BASE_URL || 'https://staging.gisfrontend.outscalers.com/login';

test.describe('Berkenbusch Super Admin Login', () => {
  const { username, password } = testUsers.superAdmin
  test('should login successfully with standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
  });

  test('should fail login with invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, 'wrongUser', password);
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessageText()).toMatch('Invalid email address.');
  });

  test('should show errors when username and password fields are empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, '', '');
    expect(await loginPage.isUsernameErrorVisible()).toBeTruthy();
    expect(await loginPage.getUsernameErrorText()).toMatch('Invalid email address.');
    expect(await loginPage.isPasswordErrorVisible()).toBeTruthy();
    expect(await loginPage.getPasswordErrorText()).toMatch('Password must be at least 6 characters.');
  });

   test.only('should fail login with SQL injection attempt', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, "' OR '1'='1", "' OR '1'='1");
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessageText()).toMatch(/Invalid email address|Login failed/i);
  });

});

test.describe('Berkenbusch Admin Login', () => {
  const { username, password } = testUsers.admin;
  const { invalidUsername, invalidPassword } = testUsers.invalidUser;
  test('should login successfully with admin user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clickAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
  });

  test('should fail login with invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clickAdminLoginButton(BASE_URL, 'wrongUser', password);
    expect(await loginPage.isErrorMessageVisible()).toBeTruthy();
    expect(await loginPage.getErrorMessageText()).toMatch('Invalid email address.');
  });

  test('should show errors when username and password fields are empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clickAdminLoginButton(BASE_URL, '', '');
    expect(await loginPage.isUsernameErrorVisible()).toBeTruthy();
    expect(await loginPage.getUsernameErrorText()).toMatch('Invalid email address.');
    expect(await loginPage.isPasswordErrorVisible()).toBeTruthy();
    expect(await loginPage.getPasswordErrorText()).toMatch('Password must be at least 6 characters.');
  });

  test('should fail login with incorrect password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clickAdminLoginButton(BASE_URL, invalidUsername, invalidPassword);
    expect(await loginPage.isAdminLoginFailedVisible()).toBeTruthy();
    expect(await loginPage.getAdminLoginFailedText()).toMatch('Login failed');
  });
});
