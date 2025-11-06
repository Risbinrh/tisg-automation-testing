const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
require('dotenv').config();

/**
 * Quick Login Test - To verify fixes
 */

test('Quick Login Test - Verify Selectors Work', async ({ page }) => {
  const loginPage = new LoginPage(page);

  console.log('🚀 Testing login with corrected selectors...');
  console.log('Email:', process.env.TEST_EMAIL);

  await test.step('Navigate to login page', async () => {
    await loginPage.navigateToLogin();
    console.log('Current URL:', page.url());
  });

  await test.step('Wait for login form', async () => {
    await loginPage.waitForLoginForm();
  });

  await test.step('Fill credentials', async () => {
    console.log('Filling username...');
    await loginPage.fillEmail(process.env.TEST_EMAIL);

    console.log('Filling password...');
    await loginPage.fillPassword(process.env.TEST_PASSWORD);
  });

  await test.step('Click login button', async () => {
    console.log('Clicking login button...');
    await loginPage.clickLoginButton();
  });

  await test.step('Wait for navigation', async () => {
    await page.waitForLoadState('networkidle', { timeout: 30000 });
    console.log('URL after login:', page.url());
  });

  await test.step('Take screenshot', async () => {
    await page.screenshot({
      path: 'test-results/screenshots/after-login.png',
      fullPage: true
    });
    console.log('Screenshot saved!');
  });

  await test.step('Verify login success', async () => {
    const isLoggedIn = await loginPage.isLoginSuccessful();
    expect(isLoggedIn, 'Should be logged in successfully').toBe(true);
  });

  console.log('🎉 Login test passed!');
});
