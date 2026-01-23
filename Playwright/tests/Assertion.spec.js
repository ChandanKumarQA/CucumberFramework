
const { test, expect } = require('@playwright/test');

test('Assertion Test', async ({ page }) => {
 await page.goto('https://demo.nopcommerce.com/');

await expect(page).toHaveURL('https://demo.nopcommerce.com/');



// Check if the 'Register' button is visible
const registerButton = page.locator("//h1[text()='Register']");
await expect(registerButton).toBeVisible();

// Click the 'Register' button
await registerButton.click();

// Verify the URL after clicking 'Register'
//await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');



const registerHeader = page.locator("//h1[text()='Register']");
await expect(registerHeader).toBeVisible();



// Check if the 'First name' input field is visible
const firstNameInput = page.locator("input[id='FirstName']");
await expect(firstNameInput).toBeVisible();
firstNameInput.fill('John');

// Check if the 'Last name' input field is visible
const lastNameInput = page.locator("//input[@id='LastName']");
await expect(lastNameInput).toBeVisible();

// Check if the 'Email' input field is visible
const emailInput = page.locator("//input[@id='Email']");
await expect(emailInput).toBeVisible();

// Check if the 'Password' input field is visible
const passwordInput = page.locator("//input[@id='Password']");
await expect(passwordInput).toBeVisible();

// Check if the 'Confirm password' input field is visible
const confirmPasswordInput = page.locator("//input[@id='ConfirmPassword']");
await expect(confirmPasswordInput).toBeVisible();  

  })