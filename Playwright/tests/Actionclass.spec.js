
import { test } from '@playwright/test';

test('Action ' + process.env.ACTION_CLASS, async ({ page }) => {
    
page.goto('https://demoblaze.com/');
const Loginbutton =  page.locator("//a[text()='Log in']");

 // Wait for it to be visible (optional but good practice)
  await expect(Loginbutton).toBeVisible();

  // Click the 'Log in' button
  await page.getByText('Loginbutton').click({ button: 'right' });
                                              
});
