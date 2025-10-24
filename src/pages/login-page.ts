import { Page} from '@playwright/test';
import { CommonUtils } from '../utils/common-utils';

export class LoginPage {
  private page: Page;
  private utils: CommonUtils;

  private usernameInput = '#«r0»-form-item';
  private passwordInput = 'input[name="password"]';
  private loginButton = 'button[type="submit"]';
  private invalidEmailError = 'p[data-slot="form-message"]';
  private usernameError = '#«r0»-form-item-message';
  private passwordError = '#«r1»-form-item-message';
  private adminLoginTabSelector = '//button[normalize-space(text())="Admin"]';
  private adminLoginFailed = 'div.bg-red-50.border.text-red-800:has-text("Login failed")';
  constructor(page: Page) {
    this.page = page;
    this.utils = new CommonUtils(page);
  }

  async clicksuperAdminLoginButton(baseUrl: string, username: string, password: string) {
    await this.utils.navigateTo(baseUrl);
    await this.utils.fillInput(this.usernameInput, '');
    await this.utils.fillInput(this.usernameInput, username);
    await this.utils.fillInput(this.passwordInput, '');
    await this.utils.fillInput(this.passwordInput, password);
    await this.utils.clickElement(this.loginButton);
  }

  async clickAdminLoginButton(baseUrl: string, username: string, password: string) {
    await this.utils.navigateTo(baseUrl);
    await this.utils.clickElement(this.adminLoginTabSelector);
    await this.utils.fillInput(this.usernameInput, '');
    await this.utils.fillInput(this.usernameInput, username);
    await this.utils.fillInput(this.passwordInput, '');
    await this.utils.fillInput(this.passwordInput, password);
    await this.utils.clickElement(this.loginButton);
  }

  async getErrorMessageText(): Promise<string> {
    return this.page.locator(this.invalidEmailError).innerText();
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return this.page.locator(this.invalidEmailError).isVisible();
  }

  async getUsernameErrorText(): Promise<string> {
    return this.page.locator(this.usernameError).innerText();
  }

  async isUsernameErrorVisible(): Promise<boolean> {
    return this.page.locator(this.usernameError).isVisible();
  }

  async getPasswordErrorText(): Promise<string> {
    return this.page.locator(this.passwordError).innerText();
  }

  async isPasswordErrorVisible(): Promise<boolean> {
    return this.page.locator(this.passwordError).isVisible();
  }
  async clickAdminLoginTab() {
    await this.utils.clickElement(this.adminLoginTabSelector);
  }

  async getAdminLoginFailedText(): Promise<string> {
    return this.page.locator(this.adminLoginFailed).innerText();
  }

  async isAdminLoginFailedVisible() {
  const errorMessage = this.page.locator('div.bg-red-50.border.text-red-800', { hasText: 'Login failed' });
  await errorMessage.waitFor({ state: 'visible', timeout: 5000 });
  return await errorMessage.isVisible();
}

}