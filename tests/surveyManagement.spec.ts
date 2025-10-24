import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login-page';
import { SurveyManagementPage } from '../src/pages/survey-management-page';
import { testUsers } from '../src/data/test-data';

const BASE_URL = process.env.BASE_URL || 'https://staging.gisfrontend.outscalers.com/login';

test.describe('Survey Management Tests', () => {
    const { username, password } = testUsers.admin;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.clickAdminLoginButton(BASE_URL, username, password);
        await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard');
    });


    test.only('should add a Driver', async ({ page }) => {
        const surveyPage = new SurveyManagementPage(page);
        await surveyPage.navigateToSurveyManagement();
        await expect(page).toHaveURL('https://staging.gisfrontend.outscalers.com/dashboard/surveys');
        await page.pause();
    });

});
