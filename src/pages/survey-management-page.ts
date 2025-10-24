import { Page, expect } from '@playwright/test';
import { CommonUtils } from '../utils/common-utils';

export class SurveyManagementPage {
    private page: Page;
    private utils: CommonUtils;
    private clickSurveyManagement = '//span[normalize-space()="Survey Management"]';
    private driverNameInput = '#name';


    constructor(page: Page) {
        this.page = page;
        this.utils = new CommonUtils(page);
    }

    async navigateToSurveyManagement() {
        await this.utils.clickElement(this.clickSurveyManagement);
    }

}
