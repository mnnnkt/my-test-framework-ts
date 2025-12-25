import { expect, type Locator, type Page } from '@playwright/test';

export class MainPage {
  private page: Page;
  private mainHeader: Locator;
  private docsHeader: Locator;
  private apiHeader: Locator;
  private communityHeader: Locator;
  private docsLink: Locator;
  private apiLink: Locator;
  private communityLink: Locator;
  private docsPostfix = '/docs/intro';
  private apiPostfix = '/docs/api/class-playwright';
  private communityPostfix = '/community/welcome';

  constructor(page: Page) {
    this.page = page;
    this.mainHeader = page.getByRole('heading', { name: 'Playwright' });
    this.docsHeader = page.getByRole('heading', { name: 'Установка', exact: true });
    this.apiHeader = page.getByRole('heading', { name: 'Библиотека Playwright', exact: true });
    this.communityHeader = page.getByRole('heading', { name: 'Добро пожаловать' });
    this.docsLink = page.getByRole('link', { name: 'Документация' });
    this.apiLink = page.getByRole('link', { name: 'API' });
    this.communityLink = page.getByRole('link', { name: 'Сообщество' });
  }

  async openMainPage() {
    await this.page.goto('/');
    await expect(this.mainHeader).toBeVisible();
  }

  async moveToAnyPage(link: Locator, postfix: string, header: Locator) {
    await this.openMainPage();
    await link.click();
    await expect(this.page).toHaveURL(postfix);
    await expect(header).toBeVisible();
  }

  async moveToDocsPage() {
    await this.moveToAnyPage(
      this.docsLink,
      this.docsPostfix,
      this.docsHeader
    );
  }

  async moveToApiPage() {
    await this.moveToAnyPage(
      this.apiLink,
      this.apiPostfix,
      this.apiHeader
    );
  }

  async moveToCommunityPage() {
    await this.moveToAnyPage(
      this.communityLink,
      this.communityPostfix,
      this.communityHeader
    );
  }
}
