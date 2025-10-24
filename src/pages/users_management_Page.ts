import { Page, expect } from '@playwright/test';
import { CommonUtils } from '../utils/common-utils';

export class UsersManagementPage {
    private page: Page;
    private utils: CommonUtils;
    private addDriverButton = 'button.bg-primary:has-text("Add Driver")';
    private driverNameInput = '#name';
    private driverEmailInput = '#email';
    private driverPhoneInput = '#phone';
    private driverLicenseInput = '#license_number';
    private driverAddressInput = '#address';
    private selectStatusDropdown = 'button[role="combobox"]:has-text("Select status")';
    private selectCityDropdown = 'button[role="combobox"]:has-text("Select cities to assign")';
    private chooseCityOption = '[role="option"]:has-text("illingen")';
    private notesInput = '#notes';
    private createDriverButton = "//button[text()='Create Driver']";
    private inspectorTabButton = 'button:has-text("My Inspectors")';
    private addInspectorButton = 'button:has-text("Add Inspector")';
    private inspectorFirstNameInput = '#first_name';
    private inspectorLastNameInput = '#last_name';
    private inspectorEmailInput = '#email';
    private inspectorPasswordInput = '#password';
    private inspectorConfirmPasswordInput = '#confirm_password';
    private createInspectorButton = "//button[text()='Create Inspector']";


    constructor(page: Page) {
        this.page = page;
        this.utils = new CommonUtils(page);
    }

    async navigateToUsersManagement() {
        await this.page.getByRole('link', { name: 'My Users' }).click();
        await expect(this.page).toHaveURL(/\/dashboard\/my-users/);
    }

    async selectStatus(optionText: string) {
        await this.utils.clickElement(this.selectStatusDropdown);
        const listbox = this.page.getByRole('listbox');
        await expect(listbox).toBeVisible(); // ensure dropdown opened
        await listbox.getByRole('option', { name: optionText, exact: true }).click();
    }


    async createDriver(driverData: {
        name: string;
        email: string;
        phone: string;
        license: string;
        address: string;
        dropdownOption: string;
        city: string;
        notes: string;
    }) {

        await this.utils.clickElement(this.addDriverButton);
        await this.utils.fillInput(this.driverNameInput, driverData.name);
        await this.utils.fillInput(this.driverEmailInput, driverData.email);
        await this.utils.fillInput(this.driverPhoneInput, driverData.phone);
        await this.utils.fillInput(this.driverLicenseInput, driverData.license);
        await this.utils.fillInput(this.driverAddressInput, driverData.address);
        await this.selectStatus(driverData.dropdownOption);
        await this.utils.clickElement(this.selectCityDropdown);
        await this.utils.clickElement(this.chooseCityOption);
        await this.utils.fillInput(this.notesInput, driverData.notes);
        //await this.utils.clickElement(this.createDriverButton);
    }

    async createInspector(inspectorData: {
        firstName: string;
        lastName: string;
        email: string;
        password: string;
    }) {
        await this.utils.clickElement(this.inspectorTabButton);
        await this.utils.clickElement(this.addInspectorButton);
        await this.utils.fillInput(this.inspectorFirstNameInput, inspectorData.firstName);
        await this.utils.fillInput(this.inspectorLastNameInput, inspectorData.lastName);
        await this.utils.fillInput(this.inspectorEmailInput, inspectorData.email);
        await this.utils.fillInput(this.inspectorPasswordInput, inspectorData.password);
        await this.utils.fillInput(this.inspectorConfirmPasswordInput, inspectorData.password);
        await this.utils.clickElement(this.createInspectorButton);
    }

}
