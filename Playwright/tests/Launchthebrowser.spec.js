// tests/Launchthebrowser.js
const { test, expect } = require('@playwright/test');

test('Google page title test', async ({ page }) => {
  await page.goto('https://google.com');
  const title = await page.title();
  console.log('Page title is:', title);
  expect(title).toContain('Google');
});


