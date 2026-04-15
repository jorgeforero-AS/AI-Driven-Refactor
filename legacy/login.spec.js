import { test, expect } from '@playwright/test';

test('login test legacy', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  const message = await page.locator('#flash').textContent();
  await expect(message).toContain('You logged into a secure area!');
});
