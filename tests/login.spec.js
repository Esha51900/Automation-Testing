import { test, expect } from '@playwright/test';

test('login and add item to cart', async ({ page }) => {

    // Navigate to the Automation Test Store homepage
    await page.goto('https://automationteststore.com/');

    // Click on the "Login or register" link
    const loginPageLink = page.locator("//a[text()='Login or register']");
    await loginPageLink.click();
``
    // Verify that the user is redirected to the login page
    await expect(page).toHaveURL(
        'https://automationteststore.com/index.php?rt=account/login'
    );

    // Locate the username field and enter the login name
    const userName = page.locator("//input[@name='loginname']");
    await userName.click();
    await userName.fill('Esha123');

    // Locate the password field and enter the password
    const password = page.locator("//input[@name='password']");
    await password.click();
    await password.fill('123456');

    // Locate and click the Login button
    const loginBtn = page.locator("//button[normalize-space()='Login']");
    await loginBtn.click();

    // verify that the dashboard page is opened
    await expect(page).toHaveURL(
        'https://automationteststore.com/index.php?rt=account/account'
    );

    // Navigate back to the home page 
    const homePage = page.locator("//a[contains(@class,'menu_home')]");
    await homePage.click();

    // verify that the home page is opened
    await expect(page).toHaveURL(
        'https://automationteststore.com/'
    );

    // Click on Dove brand items 
    const doveItems = page.locator("//a[img[@alt='Dove']]");
    await doveItems.click();

    // Verify that the Dove manufacturer page is opened
    await expect(page).toHaveURL(
        'https://automationteststore.com/index.php?rt=product/manufacturer&manufacturer_id=18'
    );

    // Locate the sorting dropdown on the product listing page
    const dropDown = page.locator("//select[@id='sort']");

    // Get the total number of options in the dropdown
    const optionCount = await dropDown.locator('option').count();

    // Select the last option in the dropdown (usually highest sort order)
    await dropDown.selectOption({ index: optionCount - 1 });

    // Locate the first "Add to Cart" button on the page
    const addToCartBtn = page.locator(
        "//a[i[contains(@class,'fa-cart-plus')]]"
    ).first();

    // Add the selected product to the cart
    await addToCartBtn.click();

    // Locate and click the Cart link to navigate to the cart page
    const cart = page.locator(
        "//a[@href='https://automationteststore.com/index.php?rt=checkout/cart' and .//span[text()='Cart']]"
    ).first();
    await cart.click();

});