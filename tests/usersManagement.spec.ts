import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login-page';
import { UsersManagementPage } from '../src/pages/users_management_Page';
import { testUsers, driverData, inspectorData } from '../src/data/test-data';

const BASE_URL = process.env.BASE_URL || 'https://staging.gisfrontend.outscalers.com/login';

test.describe('User Management Tests', () => {
  const { username, password } = testUsers.admin;
  let usersPage: UsersManagementPage;


  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clickAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
    usersPage = new UsersManagementPage(page);
    await usersPage.navigateToUsersManagement();
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/my-users');

  });


  test('should add a Driver', async ({ page }) => {

    await usersPage.createDriver({
      name: driverData.driverName,
      email: driverData.driverEmail,
      phone: driverData.driverPhone,
      license: driverData.driverLicense,
      address: driverData.driverAddress,
      dropdownOption: 'Inactive',
      city: 'Lahore',
      notes: driverData.Notes
    });

    await page.pause();
  });

  test.only('should add inspector', async ({ page }) => {
    await usersPage.createInspector({
        firstName: inspectorData.inspectorFirstName,
        lastName: inspectorData.inspectorLastName,
        email: inspectorData.inspectorEmail,
        password: inspectorData.inspectorPassword,
    });
    await page.pause();
  });
});
