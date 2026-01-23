import { test, expect } from '@playwright/test';

test('Locators', async ({ page }) => {

  await page.goto('https://www.demoblaze.com/');

  // Login button
  await page.click('#login2');

  // Wait for modal
  await page.waitForSelector('#loginusername');

  // Enter credentials
  await page.fill('#loginusername', 'testuser');
  await page.fill('#loginpassword', 'test123');

  // Click login
  await page.click("//button[normalize-space()='Log in']");

  // 🔥 IMPORTANT: wait for logout to appear
  const logoutLink = page.locator('#logout2');
  await expect(logoutLink).toBeVisible({ timeout: 10000 });

});
