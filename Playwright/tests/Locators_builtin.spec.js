const { test, expect } = require('@playwright/test');

test('Locate and interact with elements on OrangeHRM login page', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/');
  const logo= await page.getByAltText('company-branding') 
  await expect (logo).toBeVisible();
  // Fill username and password fields
  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  
  // Click the login button
  await page.getByRole( 'button', {type: 'submit'} ).click()
  
  // Wait for the user dropdown name to be visible
  const userNameElement = await page.locator('p.oxd-userdropdown-name');
  await expect(userNameElement).toBeVisible();

});
