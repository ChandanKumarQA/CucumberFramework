const { test } = require('@playwright/test');

test('Capture payload and abort AFTER Update Details click', async ({ page }) => {

  // ---- Login ----
  await page.goto('https://admin.izooto.com/login');
  await page.fill('input[name="email"]', 'chandan@izooto.com');
  await page.fill('input[name="password"]', 'Chandan@123');

  await Promise.all([
    page.waitForNavigation(),
    page.click('button[type="submit"]')
  ]);

  // ---- Navigate ----
  await page.goto('https://admin.izooto.com/admin/med-timezone');


  // ---- Get Data ----
  await page.fill(
    'input[placeholder="Enter Channel ID/PID here"]',
    'a6984565-b44c-4cf1-9e07-a86b2c83651b'
  );
  await page.click('button:has-text("Get Data")');

   await page.locator('button[role="tab"]', { hasText: 'Schedule' }).click();

  // =========================================
  // 🔥 INTERCEPT PATCH API (BEFORE UPDATE CLICK)
  // =========================================
  await page.route('**/case/mediation-publisher-data**', route => {
    const request = route.request();

    if (request.method() === 'PATCH') {
      console.log('✅ UPDATE DETAILS CLICKED');
      console.log('➡️ PATCH PAYLOAD:', request.postDataJSON());

      // ❌ ABORT API (no backend update)
      return route.abort();
    }

    route.continue();
  });

  // ---- CLICK UPDATE DETAILS ----
  await page.locator('button', { hasText: 'Update Details' }).click();

  await page.locator('button[role="tab"]', { hasText: 'Schedule' }).click();


  await page.waitForTimeout(3000);
  await page.pause();

});
