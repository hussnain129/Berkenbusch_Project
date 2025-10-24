import { Page } from '@playwright/test';
import { CommonUtils } from '../utils/common-utils';
import path from 'path';
const cityName = "Test City";
export class CityManagementPage {
    private page: Page;
    private utils: CommonUtils;

    private cityManagementTab = 'span:has-text("City Management")';
    private addCityButton = 'button:has-text("Add City")';
    private cityNameInput = '#name';
    private MaterialInput = '#material';
    private constructionYearInput = '#construction_year';
    private diameterInput = '#diameter_mm';   
    private uploadBoundaryFileSelector = '#boundary-file';
    private uploadVALFileSelector = '#val-file';
    private uploadHALFileSelector = '#hal-file';
    private saveButton = 'button:has-text("Save City")';
    private deleteButton =`//tr[.//div[text()='${cityName}']]//button[normalize-space()='Delete']`;
    private confirmDeleteButton = `//button[normalize-space(text())='Delete City']`;

    
    constructor(page: Page) {
        this.page = page;
        this.utils = new CommonUtils(page);
    }
    
    async enterCityName(name: string) {
        await this.utils.fillInput(this.cityNameInput, name);
    }

    async enterMaterial(material: string) {
        await this.utils.fillInput(this.MaterialInput, material);
    }

    async enterConstructionYear(year: string) {
        await this.utils.fillInput(this.constructionYearInput, year);
    }

    async enterDiameter(diameter: string) {
        await this.utils.fillInput(this.diameterInput, diameter);
    }

     async uploadBoundaryFile(filePath: string) {
        const resolvedPath = path.resolve(filePath);
        await this.page.setInputFiles(this.uploadBoundaryFileSelector, resolvedPath);
    }

    async uploadHALFile(filePath: string) {
        const resolvedPath = path.resolve(filePath);
        await this.page.setInputFiles(this.uploadHALFileSelector, resolvedPath);
    }

    async uploadVALFile(filePath: string) {
        const resolvedPath = path.resolve(filePath);
        await this.page.setInputFiles(this.uploadVALFileSelector, resolvedPath);
    }

    async navigateToCityManagement() {
        await this.utils.clickElement(this.cityManagementTab);
    }

    async clickAddCity() {
        await this.utils.clickElement(this.addCityButton);
    }

    async clickSaveCity() {
        await this.utils.clickElement(this.saveButton);
    }
    async clickDeleteCity() {
        await this.utils.clickElement(this.deleteButton);
    }
    async confirmDeleteCity() {
        await this.utils.clickElement(this.confirmDeleteButton);
    }

} 