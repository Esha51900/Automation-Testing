import { test, expect } from '@playwright/test';

test('login and add item to cart', async ({ page }) => {

    await page.goto('https://automationteststore.com/')

    const loginPageLink = page.locator("//a[text()='Login or register']");
    await loginPageLink.click()

    await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=account/login');

    const userName = page.locator("//input[@name='loginname']");
    await userName.fill('Esha123');

    const password = page.locator("//input[@name='password']");
    await password.fill('1234');

    const loginBtn = page.locator("//button[@title='Login']");
    await loginBtn.click();

    await expect(page).toHaveURL('https://automationteststore.com/');

    const doveItems = page.locator("//a[.//img[@alt='Dove']]")
    await doveItems.click();

    await expect(page).toHaveURL('https://automationteststore.com/index.php?rt=product/manufacturer&manufacturer_id=18');

    const addToCartBtn =  page.locator("//a[@data-id='76']");
    await addToCartBtn.click();

    const cart =  page.locator("//a[.//span[text()='Cart']]");
    await cart.click();
  
});