const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
require('dotenv').config();

/**
 * Authentication Test Suite
 * Tests for login, logout, and authentication flows
 */

test.describe('Authentication Tests', () => {
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
  });

  test('TC001 - Valid Login with Correct Credentials', async ({ page }) => {
    // Test to verify successful login with valid credentials
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLogin();
      await loginPage.waitForLoginForm();
    });

    await test.step('Enter valid credentials', async () => {
      await loginPage.fillEmail(process.env.TEST_EMAIL);
      await loginPage.fillPassword(process.env.TEST_PASSWORD);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
    });

    await test.step('Verify successful login', async () => {
      // Wait for page to load after login
      await page.waitForLoadState('networkidle', { timeout: 30000 });

      // Take screenshot for verification
      await page.screenshot({
        path: 'test-results/screenshots/successful-login.png',
        fullPage: true
      });

      // Check if login was successful
      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn, 'User should be logged in successfully').toBe(true);

      // Verify URL changed (not on login page anymore)
      const currentUrl = page.url();
      expect(currentUrl).not.toContain('login');

      console.log('✅ Login successful! Current URL:', currentUrl);
    });
  });

  test('TC002 - Invalid Login with Wrong Password', async ({ page }) => {
    // Test to verify login fails with incorrect password
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLogin();
      await loginPage.waitForLoginForm();
    });

    await test.step('Enter invalid credentials', async () => {
      await loginPage.fillEmail(process.env.TEST_EMAIL);
      await loginPage.fillPassword('WrongPassword123!');
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
      await page.waitForTimeout(3000); // Wait for error message
    });

    await test.step('Verify login failed', async () => {
      // Check if error message is displayed
      const hasError = await loginPage.hasErrorMessage();

      // Should either show error or stay on login page
      const currentUrl = page.url();
      const stillOnLoginPage = currentUrl.includes('login') || currentUrl === process.env.BASE_URL;

      expect(
        hasError || stillOnLoginPage,
        'Login should fail with wrong password'
      ).toBe(true);

      // Take screenshot
      await page.screenshot({
        path: 'test-results/screenshots/failed-login-wrong-password.png',
        fullPage: true
      });

      console.log('✅ Login correctly failed with wrong password');
    });
  });

  test('TC003 - Invalid Login with Wrong Email', async ({ page }) => {
    // Test to verify login fails with incorrect email
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLogin();
      await loginPage.waitForLoginForm();
    });

    await test.step('Enter invalid email', async () => {
      await loginPage.fillEmail('wrongemail@example.com');
      await loginPage.fillPassword(process.env.TEST_PASSWORD);
    });

    await test.step('Click login button', async () => {
      await loginPage.clickLoginButton();
      await page.waitForTimeout(3000);
    });

    await test.step('Verify login failed', async () => {
      const hasError = await loginPage.hasErrorMessage();
      const currentUrl = page.url();
      const stillOnLoginPage = currentUrl.includes('login') || currentUrl === process.env.BASE_URL;

      expect(
        hasError || stillOnLoginPage,
        'Login should fail with wrong email'
      ).toBe(true);

      await page.screenshot({
        path: 'test-results/screenshots/failed-login-wrong-email.png',
        fullPage: true
      });

      console.log('✅ Login correctly failed with wrong email');
    });
  });

  test('TC004 - Login with Empty Fields', async ({ page }) => {
    // Test to verify validation for empty fields
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLogin();
      await loginPage.waitForLoginForm();
    });

    await test.step('Try to login without entering credentials', async () => {
      await loginPage.clickLoginButton();
      await page.waitForTimeout(2000);
    });

    await test.step('Verify login is prevented', async () => {
      // Should show validation error or prevent submission
      const currentUrl = page.url();
      const stillOnLoginPage = currentUrl.includes('login') || currentUrl === process.env.BASE_URL;

      expect(stillOnLoginPage, 'Should stay on login page with empty fields').toBe(true);

      await page.screenshot({
        path: 'test-results/screenshots/empty-fields-validation.png',
        fullPage: true
      });

      console.log('✅ Login correctly prevented with empty fields');
    });
  });

  test('TC005 - Login and Logout Flow', async ({ page }) => {
    // Test complete login and logout flow
    await test.step('Login successfully', async () => {
      await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);

      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn, 'Should be logged in').toBe(true);

      console.log('✅ Logged in successfully');
    });

    await test.step('Verify home page loaded', async () => {
      await homePage.navigateToHome();
      const isLoaded = await homePage.isPageLoaded();
      expect(isLoaded, 'Home page should load').toBe(true);
    });

    await test.step('Logout', async () => {
      const logoutSuccess = await loginPage.logout();

      // Take screenshot after logout
      await page.screenshot({
        path: 'test-results/screenshots/after-logout.png',
        fullPage: true
      });

      console.log('✅ Logout flow completed');
    });
  });

  test('TC006 - Session Persistence Check', async ({ page }) => {
    // Test to check if session persists after login
    await test.step('Login successfully', async () => {
      await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);

      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn, 'Should be logged in').toBe(true);
    });

    await test.step('Navigate to different page and back', async () => {
      // Go to home page
      await homePage.navigateToHome();
      await page.waitForTimeout(2000);

      // Check if still logged in
      const stillLoggedIn = await homePage.isUserLoggedIn();
      expect(stillLoggedIn, 'Session should persist').toBe(true);

      console.log('✅ Session persisted across navigation');
    });
  });

  test('TC007 - Login Form Validation', async ({ page }) => {
    // Test to verify form field validations
    await test.step('Navigate to login page', async () => {
      await loginPage.navigateToLogin();
      await loginPage.waitForLoginForm();
    });

    await test.step('Check email field accepts valid format', async () => {
      await loginPage.fillEmail(process.env.TEST_EMAIL);

      // Verify email is filled
      const emailValue = await page.inputValue(loginPage.selectors.emailInput);
      expect(emailValue).toBe(process.env.TEST_EMAIL);

      console.log('✅ Email field accepts valid email format');
    });

    await test.step('Check password field is masked', async () => {
      await loginPage.fillPassword(process.env.TEST_PASSWORD);

      // Verify password input type is 'password'
      const passwordType = await page.getAttribute(
        loginPage.selectors.passwordInput,
        'type'
      );
      expect(passwordType).toBe('password');

      console.log('✅ Password field is properly masked');
    });

    await page.screenshot({
      path: 'test-results/screenshots/login-form-validation.png',
      fullPage: true
    });
  });
});
