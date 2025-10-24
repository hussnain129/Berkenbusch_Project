import { Page } from '@playwright/test';
import { CommonUtils } from '../utils/common-utils';

export class ProfilePage {
    private page: Page;
    private utils: CommonUtils;

    private clickProfileTab = '//a[normalize-space(.)="Profile"]'
    private firstNameInput = '//input[@name="first_name"]';
    private lastNameInput = '//input[@name="last_name"]';
    private emailInput = 'input[name="email"]';
    private saveButton = 'button:has-text("Save Changes")';
    private passwordTab = 'button[aria-controls*="password"]';
    private currentPasswordInput = 'input[name="currentPassword"]';
    private newPasswordInput = 'input[name="newPassword"]';
    private confirmNewPasswordInput = 'input[name="confirmPassword"]';
    private updatePasswordButton = 'button:has-text("Update Password")';

    constructor(page: Page) {
        this.page = page;
        this.utils = new CommonUtils(page);
    }

    async navigateToProfileTab() {
        await this.utils.clickElement(this.clickProfileTab);
    }

    async enterFirstName(firstName: string) {
        await this.utils.fillInput(this.firstNameInput, firstName);
    }

    async enterLastName(lastName: string) {
        await this.utils.fillInput(this.lastNameInput, lastName);
    }

    async enterEmail(email: string) {
        await this.utils.fillInput(this.emailInput, email);
    }
    async clickSaveButton() {
        await this.utils.clickElement(this.saveButton);
    }

    async navigateToPasswordTab() {
        await this.utils.clickElement(this.passwordTab);
    }

    async enterCurrentPassword(currentPassword: string) {
        await this.utils.fillInput(this.currentPasswordInput, currentPassword);
    }

    async enterNewPassword(newPassword: string) {
        await this.utils.fillInput(this.newPasswordInput, newPassword);
    }

    async enterConfirmNewPassword(confirmNewPassword: string) {
        await this.utils.fillInput(this.confirmNewPasswordInput, confirmNewPassword);
    }
    async clickUpdatePasswordButton() {
        await this.utils.clickElement(this.updatePasswordButton);
    }
} 