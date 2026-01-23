const { test } = require('@playwright/test');

test('Locate multiple itme', async ({ page }) => {
  await page.goto("https://demoblaze.com/");

  // Get all anchor elements
//   const links = await page.$$('a');

//   // Iterate with a for...of loop and await textContent properly
//   for (const link of links) {
//     const linkText = await links.textContent();
//     console.log(linkText);
//   }
const products=await page.$$("//div[@id='tbodyid']//div//h4//a")//multiple element
for(const product of products){
  const allproduct = await product.textContent();

  console.log(allproduct);


}
  // Close the page after everything
  await page.close();
});
