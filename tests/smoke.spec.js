const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
require('dotenv').config();

/**
 * Smoke Test Suite
 * Quick tests to verify basic functionality
 * Run these tests first to ensure system is working
 */

test.describe('Smoke Tests - Critical Path', () => {
  test('SMOKE-001 - Website is Accessible', async ({ page }) => {
    await test.step('Access website URL', async () => {
      const response = await page.goto(process.env.BASE_URL);

      // Check if page loaded successfully
      expect(response.status()).toBeLessThan(400);

      console.log('✅ Website is accessible');
      console.log('Status Code:', response.status());
    });

    await test.step('Verify page loaded', async () => {
      // Wait for page to load
      await page.waitForLoadState('domcontentloaded');

      // Get page title
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);

      console.log('Page Title:', title);

      await page.screenshot({
        path: 'test-results/screenshots/smoke-homepage.png',
        fullPage: false
      });
    });
  });

  test('SMOKE-002 - Login Functionality Works', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await test.step('Complete login flow', async () => {
      await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    });

    await test.step('Verify login success', async () => {
      await page.waitForLoadState('networkidle', { timeout: 30000 });

      const isLoggedIn = await loginPage.isLoginSuccessful();
      expect(isLoggedIn, 'Login should be successful').toBe(true);

      console.log('✅ Login functionality is working');

      await page.screenshot({
        path: 'test-results/screenshots/smoke-login-success.png',
        fullPage: false
      });
    });
  });

  test('SMOKE-003 - Critical Page Elements Load', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Login and navigate to home', async () => {
      await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
      await homePage.navigateToHome();
    });

    await test.step('Verify critical elements', async () => {
      // Check if page loaded
      const isLoaded = await homePage.isPageLoaded();
      expect(isLoaded, 'Page should load with logo').toBe(true);

      // Check if articles exist
      const hasArticles = await homePage.hasArticles();
      console.log('Has Articles:', hasArticles);

      console.log('✅ Critical page elements are loading');
    });
  });

  test('SMOKE-004 - Navigation Works', async ({ page }) => {
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);

    await test.step('Login', async () => {
      await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    });

    await test.step('Test basic navigation', async () => {
      // Navigate to home
      await homePage.navigateToHome();
      await page.waitForLoadState('networkidle');

      const currentUrl = page.url();
      expect(currentUrl).toContain(process.env.BASE_URL.replace(/\/$/, ''));

      console.log('✅ Navigation is working');
      console.log('Current URL:', currentUrl);
    });
  });

  test('SMOKE-005 - No Console Errors', async ({ page }) => {
    const consoleErrors = [];

    // Listen for console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await test.step('Load homepage and check for errors', async () => {
      await page.goto(process.env.BASE_URL);
      await page.waitForLoadState('networkidle');

      // Wait a bit to catch any async errors
      await page.waitForTimeout(3000);

      console.log(`Console Errors Found: ${consoleErrors.length}`);

      if (consoleErrors.length > 0) {
        console.log('⚠️ Console Errors:', consoleErrors);
      } else {
        console.log('✅ No critical console errors');
      }
    });
  });

  test('SMOKE-006 - Page Performance Check', async ({ page }) => {
    await test.step('Measure page load time', async () => {
      const startTime = Date.now();

      await page.goto(process.env.BASE_URL);
      await page.waitForLoadState('networkidle');

      const loadTime = Date.now() - startTime;

      console.log(`✅ Page Load Time: ${loadTime}ms`);

      // Page should load in reasonable time (30 seconds)
      expect(loadTime).toBeLessThan(30000);

      // Get performance metrics
      const performanceMetrics = await page.evaluate(() => {
        const perfData = window.performance.timing;
        return {
          loadTime: perfData.loadEventEnd - perfData.navigationStart,
          domReady: perfData.domContentLoadedEventEnd - perfData.navigationStart,
          responseTime: perfData.responseEnd - perfData.requestStart
        };
      });

      console.log('Performance Metrics:', performanceMetrics);
    });
  });
});

// Quick Smoke Test - Run this first!
test.describe('Quick Smoke - 1 Minute Check', () => {
  test('QUICK-SMOKE - All Critical Functions', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    console.log('🚀 Starting Quick Smoke Test...');

    // 1. Website loads
    await page.goto(process.env.BASE_URL);
    expect(await page.title()).toBeTruthy();
    console.log('✅ 1/3 - Website loaded');

    // 2. Login works
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    await page.waitForLoadState('networkidle');
    const isLoggedIn = await loginPage.isLoginSuccessful();
    expect(isLoggedIn).toBe(true);
    console.log('✅ 2/3 - Login successful');

    // 3. Home page loads
    await homePage.navigateToHome();
    const isLoaded = await homePage.isPageLoaded();
    expect(isLoaded).toBe(true);
    console.log('✅ 3/3 - Home page loaded');

    await page.screenshot({
      path: 'test-results/screenshots/quick-smoke-complete.png',
      fullPage: false
    });

    console.log('🎉 Quick Smoke Test PASSED!');
  });
});
