import { test, expect } from '@playwright/test';

test('goto skin care category and add sale items to cart', async ({ page }) => {
  await page.goto('https://automationteststore.com/');

  // Click on Skin Care category
  const skinCareCategory = page.locator('//*[@id="categorymenu"]/nav/ul/li[4]/a');
  await skinCareCategory.click();

 
  const productsList = page.locator("//div[contains(@class,'thumbnails')]//div[contains(@class,'col-md-3')]");
  const itemsCount = await productsList.count();
  const sales = [];
  let outOfStock=0;

  for (let i = 0; i < itemsCount; i++) {
    const product = productsList.nth(i);

    
    const productNameLocator = product.locator("a.prdocutname");
    const productName = await productNameLocator.innerText();

    // Check if product has sale badge
    const saleBadgeCount = await product.locator("span.sale").count();
    outOfStock = await product.locator("span.nostock").count();

    if (saleBadgeCount > 0) {
      sales.push(productName);

      
       await product.click();

      // Force click Add to Cart inside this product
      const addToCartBtn = product.locator("a.productcart");
      await addToCartBtn.click();


    } 
  }

  console.log(`Sale products (${sales.length}):`, sales);
  console.log(outOfStock)
});