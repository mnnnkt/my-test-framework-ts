import { test as baseTest } from '@playwright/test';
import { MainPage } from '../pages/main-page';

export const test = baseTest.extend<{
  mainPage: MainPage;
}>({
  mainPage: async ({ page }, use) => {
    const mainPage = new MainPage(page);
    await use(mainPage);
  },
});

export { expect } from '@playwright/test';
export type { Page } from '@playwright/test';
