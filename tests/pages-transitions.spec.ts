import { test } from './fixtures';

test("Ссылка 'Документация' ведёт на страницу с документацией", async ({ mainPage }) => {
  await mainPage.moveToDocsPage();
});

test("Ссылка 'API' ведёт на страницу с документацией по api", async ({ mainPage }) => {
  await mainPage.moveToApiPage();
});

test("Ссылка 'Сообщество' ведёт на страницу со ссылками на социальные сети и блоги", async ({ mainPage }) => {
  await mainPage.moveToCommunityPage();
});
