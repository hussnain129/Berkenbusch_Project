import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login-page';
import { testUsers } from '../src/data/test-data';
import { CityManagementPage } from '../src/pages/city-management-page';
import { cityData } from '../src/data/test-data';

const BASE_URL = process.env.BASE_URL || 'https://staging.gisfrontend.outscalers.com/login';
const BOUNDARY_KML_FILE_PATH = process.env.LOGO_PATH || 'src/files/boundary/S.W.4.7_N_4J.kml';
const HAL_KML_FILE_PATH = process.env.LOGO_PATH || 'src/files/HAL/S.W.4.7_N_4J_HAL.kml';
const VAL_KML_FILE_PATH = process.env.LOGO_PATH || 'src/files/VAL/S.W.4.7_N_4J_VL.kml';

test.describe('Berkenbusch Super Admin Login', () => {

  const { username, password } = testUsers.superAdmin;
  const { randomCityName, randomMaterial, randomYear } = cityData;

  test.skip('should add city', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
    const cityManagementPage = new CityManagementPage(page);
    await cityManagementPage.navigateToCityManagement();
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/city-management');
    await cityManagementPage.clickAddCity();
    await cityManagementPage.enterCityName(randomCityName);
    await cityManagementPage.enterMaterial(randomMaterial);
    await cityManagementPage.enterConstructionYear(randomYear.toString());
    await cityManagementPage.enterDiameter('500');
    await cityManagementPage.uploadBoundaryFile(BOUNDARY_KML_FILE_PATH);
    await cityManagementPage.uploadHALFile(HAL_KML_FILE_PATH);
    await cityManagementPage.uploadVALFile(VAL_KML_FILE_PATH);
    await cityManagementPage.clickSaveCity();
    await page.pause();
  });

  test('should delete city', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.clicksuperAdminLoginButton(BASE_URL, username, password);
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
    const cityManagementPage = new CityManagementPage(page);
    await cityManagementPage.navigateToCityManagement();
    await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/city-management');
    await cityManagementPage.clickDeleteCity();
    await cityManagementPage.confirmDeleteCity();
    await page.pause();
  });

});
