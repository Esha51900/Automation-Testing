import { test, expect } from '@playwright/test';

test('Select all products ending with M in men category', async ({ page }) => {
  // Open Automation Test Store homepage
  await page.goto('https://automationteststore.com/');

  const loginPageLink = page.locator('#customer_menu_top');
  await loginPageLink.click();

  // ---------- Login ----------
  const loginName = page.locator('#loginFrm_loginname');
  const password = page.locator('#loginFrm_password');
  const loginBtn = page.getByRole('button', { name: 'Login' });

  await loginName.click();
  await loginName.fill('esha123');

  await password.click();
  await password.fill('123456');

  await loginBtn.click();

  // Navigate to Men category using navbar link (absolute XPath)
  const menSection = page.locator("xpath=/html/body/div/div[1]/div[1]/section/nav/ul/li[6]/a");
  await menSection.click();

  // Locate all product cards inside the thumbnails container
  // Each .col-md-3 div represents a single product
  const products = page.locator('//div[contains(@class,"thumbnails")]//div[contains(@class,"col-md-3")]');

  // Get total number of products in Men category
  const totalProducts = await products.count();

  // Locate Add to Cart button (will be used on product detail page)
  const addToCartBtn = page.locator('.cart');

  // Loop through all products one by one
  for (let i = 0; i < totalProducts; i++) {
    const product = products.nth(i);

    // Get product name text from the product card
    const itemName = (await product.locator('.prdocutname').innerText()).trim();

    // Check if product name ends with 'm' or 'M'
    if (itemName.endsWith('m') || itemName.endsWith('M')) {

      // Click on product thumbnail to open product detail page
      await product.locator('.thumbnail').click();

      // Click Add to Cart button on product detail page
      await addToCartBtn.click();

      // Navigate back to product detail page history
      await page.goBack();

      // Navigate back again to return to Men category listing
      await page.goBack();
    }
  }

  // Navigate to cart page to view added products
  await page.goto('https://automationteststore.com/index.php?rt=checkout/cart');
});
