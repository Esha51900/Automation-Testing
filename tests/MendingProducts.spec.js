import { test, expect } from '@playwright/test';

test('Select all products ending with M in men category', async ({ page }) => {
  await page.goto('https://automationteststore.com');

  // navigate to men category
  const menSection = page.locator("xpath=/html/body/div/div[1]/div[1]/section/nav/ul/li[6]/a");
  await menSection.click();

  // select all products ending with M or m
   const productsEndingWithM = page.locator('a.prdocutname', {
    hasText: /m$/i
   });

   // count products
   const count = await productsEndingWithM.count();
   console.log(count)

   // locate add to cart button
   const addToCartBtn = page.locator('.cart');

  // click all matching products and add it to the cart
  for (let i = 0; i < count; i++) {
    const product = productsEndingWithM.nth(i);
    await product.click();
    await addToCartBtn.click();
  }

  // navigate to cart page
  await page.goto('https://automationteststore.com/index.php?rt=checkout/cart')

});
