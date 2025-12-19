import { test, expect } from '@playwright/test';

test('login and add items to cart', async ({ page }) => {

  // ---------- Navigation ----------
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

  // ----------Select Category(Apparel & Accessories) ----------
  const apparelLink = page.getByRole('link', { name: 'Apparel & accessories' });
  await apparelLink.click();

  // ---------- Sort(low to high price) ----------
  const sortDropdown = page.locator('#sort');
  await sortDropdown.selectOption('p.price-ASC');

  // ---------- Product 1 (add to the cart)----------
  const product120 = page.locator('a[data-id="120"]').first();
  const addToCartBtn = page.locator('.cart');

  await product120.click();
  await addToCartBtn.click();

  // ---------- Product 2(add to the cart) ----------
  await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68&sort=p.price-ASC&limit=20');

  const product119 = page.locator('[data-id="119"]').first();
  await product119.click();
  await addToCartBtn.click();

  await page.goto('https://automationteststore.com/index.php?rt=product/category&path=68&sort=p.price-ASC&limit=20');

  // ------select shoes category-----
  const firstProduct = page.locator('.col-md-2 > a').first();
  await firstProduct.click();

  // ----- sort(high to low price)------
  await sortDropdown.selectOption('p.price-DESC');

  //-------Product 3(add to the cart)-----
  const product115 = page.locator('[data-id="115"]').first();
  await product115.click();

  // ---------- Quantity (add quantity 2)----------
  const productQuantity = page.locator('#product_quantity');
  await productQuantity.click();
  await productQuantity.fill('2');

  await addToCartBtn.click();

  // ---------- Cart ----------
  await page.goto('https://automationteststore.com/index.php?rt=checkout/cart');

  //--------verify all selected items in the cart--------
  await page.locator('//a[text()="Fruit of the Loom T-Shirts 5 Pack - Super Premium"]').toBeVisible();
  await page.locator('//a[text()="Jersey Cotton Striped Polo Shirt"]').toBeVisible();
  await page.locator('//a[text()="Fiorella Purple Peep Toes"]').toBeVisible();
});


