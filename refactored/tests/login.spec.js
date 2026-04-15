import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';

test('login test refactored', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  const message = await loginPage.getMessage();
  await expect(message).toContain('You logged into a secure area!');
});
