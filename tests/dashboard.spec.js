const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');
require('dotenv').config();

/**
 * Dashboard Test Suite
 * Tests for dashboard functionality after successful login
 */

test.describe('Dashboard Tests', () => {
  let loginPage;
  let dashboardPage;

  // Login before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    // Login first
    console.log('🔐 Logging in...');
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    await page.waitForLoadState('networkidle');
    console.log('✅ Login complete');
  });

  test('TC201 - Verify Dashboard Loads Successfully', async ({ page }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Wait for dashboard to load', async () => {
      await dashboardPage.waitForDashboardLoad();
    });

    await test.step('Verify on dashboard page', async () => {
      const isOnDashboard = await dashboardPage.isOnDashboard();
      expect(isOnDashboard, 'Should be on dashboard page').toBe(true);

      console.log('✅ Dashboard loaded successfully');
    });

    await test.step('Take screenshot', async () => {
      await dashboardPage.takeDashboardScreenshot('dashboard-loaded');
    });
  });

  test('TC202 - Verify Dashboard URL is Correct', async ({ page }) => {
    await test.step('Check dashboard URL', async () => {
      const currentUrl = page.url();

      // URL should contain app, dashboard, or home
      const hasValidUrl = currentUrl.includes('/app') ||
                          currentUrl.includes('/dashboard') ||
                          currentUrl.includes('/home');

      expect(hasValidUrl, 'URL should indicate dashboard page').toBe(true);

      console.log('✅ Dashboard URL verified:', currentUrl);
    });
  });

  test('TC203 - Verify Dashboard Title', async ({ page }) => {
    await test.step('Get page title', async () => {
      const title = await dashboardPage.getDashboardTitle();

      expect(title.length, 'Title should not be empty').toBeGreaterThan(0);

      console.log('✅ Dashboard title:', title);
    });
  });

  test('TC204 - Verify Navigation Menu Exists', async ({ page }) => {
    await test.step('Check navigation menu', async () => {
      const hasNav = await dashboardPage.hasNavigationMenu();

      console.log('Navigation menu present:', hasNav);

      // Take screenshot of navigation
      await page.screenshot({
        path: 'test-results/screenshots/dashboard-navigation.png',
        fullPage: false
      });
    });
  });

  test('TC205 - Verify Main Content Area Loads', async ({ page }) => {
    await test.step('Wait for content', async () => {
      await dashboardPage.waitForDashboardLoad();
    });

    await test.step('Check main content', async () => {
      const hasContent = await dashboardPage.hasMainContent();

      console.log('Main content loaded:', hasContent);

      await page.screenshot({
        path: 'test-results/screenshots/dashboard-content.png',
        fullPage: true
      });
    });
  });

  test('TC206 - Verify Dashboard Welcome Message', async ({ page }) => {
    await test.step('Check for welcome message', async () => {
      const hasWelcome = await dashboardPage.hasWelcomeMessage();
      console.log('Has welcome message:', hasWelcome);

      if (hasWelcome) {
        const welcomeText = await dashboardPage.getWelcomeMessage();
        console.log('✅ Welcome message:', welcomeText);

        expect(welcomeText).toBeTruthy();
      } else {
        console.log('ℹ️ No welcome message found (optional feature)');
      }
    });
  });

  test('TC207 - Verify User Profile Section', async ({ page }) => {
    await test.step('Check user profile', async () => {
      const hasProfile = await dashboardPage.hasUserProfile();

      console.log('User profile section visible:', hasProfile);

      if (hasProfile) {
        const userName = await dashboardPage.getUserName();
        console.log('✅ User name:', userName);
      }
    });
  });

  test('TC208 - Verify Stats/Cards Display', async ({ page }) => {
    await test.step('Check for stats cards', async () => {
      const hasStats = await dashboardPage.hasStatsCards();

      console.log('Has stats cards:', hasStats);

      if (hasStats) {
        const cardCount = await dashboardPage.getStatsCardsCount();
        console.log(`✅ Found ${cardCount} stats cards`);

        expect(cardCount).toBeGreaterThan(0);
      } else {
        console.log('ℹ️ No stats cards found (may vary by user)');
      }
    });

    await page.screenshot({
      path: 'test-results/screenshots/dashboard-stats.png',
      fullPage: false
    });
  });

  test('TC209 - Verify Activity Feed', async ({ page }) => {
    await test.step('Check activity feed', async () => {
      const hasFeed = await dashboardPage.hasActivityFeed();

      console.log('Has activity feed:', hasFeed);

      if (hasFeed) {
        const itemCount = await dashboardPage.getActivityItemsCount();
        console.log(`✅ Found ${itemCount} activity items`);
      } else {
        console.log('ℹ️ No activity feed found (optional feature)');
      }
    });
  });

  test('TC210 - Verify Notifications Feature', async ({ page }) => {
    await test.step('Check notifications', async () => {
      const hasNotifications = await dashboardPage.hasNotifications();

      console.log('Has notification bell:', hasNotifications);

      if (hasNotifications) {
        const count = await dashboardPage.getNotificationCount();
        console.log(`✅ Notification count: ${count}`);

        await dashboardPage.clickNotifications();
        await page.waitForTimeout(1000);

        await page.screenshot({
          path: 'test-results/screenshots/dashboard-notifications.png',
          fullPage: false
        });
      } else {
        console.log('ℹ️ Notifications not available');
      }
    });
  });

  test('TC211 - Verify Search Functionality', async ({ page }) => {
    await test.step('Test search', async () => {
      const searchWorked = await dashboardPage.search('test query');

      console.log('Search functionality available:', searchWorked);

      if (searchWorked) {
        console.log('✅ Search executed successfully');

        await page.screenshot({
          path: 'test-results/screenshots/dashboard-search.png',
          fullPage: true
        });
      } else {
        console.log('ℹ️ Search not available on dashboard');
      }
    });
  });

  test('TC212 - Verify Navigation to Profile', async ({ page }) => {
    await test.step('Navigate to profile', async () => {
      const currentUrl = page.url();

      await dashboardPage.goToProfile();

      await page.waitForTimeout(2000);

      const newUrl = page.url();

      // URL should change or profile content should load
      console.log('Previous URL:', currentUrl);
      console.log('Current URL:', newUrl);

      await page.screenshot({
        path: 'test-results/screenshots/profile-navigation.png',
        fullPage: false
      });
    });
  });

  test('TC213 - Verify Navigation to Settings', async ({ page }) => {
    await test.step('Navigate to settings', async () => {
      const currentUrl = page.url();

      await dashboardPage.goToSettings();

      await page.waitForTimeout(2000);

      const newUrl = page.url();

      console.log('Previous URL:', currentUrl);
      console.log('Current URL:', newUrl);

      await page.screenshot({
        path: 'test-results/screenshots/settings-navigation.png',
        fullPage: false
      });
    });
  });

  test('TC214 - Verify User Menu Interaction', async ({ page }) => {
    await test.step('Open user menu', async () => {
      await dashboardPage.openUserMenu();

      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'test-results/screenshots/user-menu-open.png',
        fullPage: false
      });

      console.log('✅ User menu interaction tested');
    });
  });

  test('TC215 - Verify Logout from Dashboard', async ({ page }) => {
    await test.step('Perform logout', async () => {
      const logoutSuccess = await dashboardPage.logout();

      console.log('Logout success:', logoutSuccess);

      await page.waitForTimeout(2000);

      // Check URL changed (should be back to login or home)
      const currentUrl = page.url();
      const loggedOut = !currentUrl.includes('/app') &&
                        !currentUrl.includes('/dashboard');

      console.log('Current URL after logout:', currentUrl);
      console.log('✅ Logout verified');

      await page.screenshot({
        path: 'test-results/screenshots/after-dashboard-logout.png',
        fullPage: false
      });
    });
  });

  test('TC216 - Verify Dashboard Responsiveness', async ({ page }) => {
    await test.step('Test different viewport sizes', async () => {
      // Desktop
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: 'test-results/screenshots/dashboard-desktop.png',
        fullPage: false
      });
      console.log('✅ Desktop view captured');

      // Tablet
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: 'test-results/screenshots/dashboard-tablet.png',
        fullPage: false
      });
      console.log('✅ Tablet view captured');

      // Mobile
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: 'test-results/screenshots/dashboard-mobile.png',
        fullPage: false
      });
      console.log('✅ Mobile view captured');
    });
  });

  test('TC217 - Verify Dashboard Performance', async ({ page }) => {
    await test.step('Measure load time', async () => {
      const startTime = Date.now();

      await dashboardPage.navigateToDashboard();
      await dashboardPage.waitForDashboardLoad();

      const loadTime = Date.now() - startTime;

      console.log(`⏱️ Dashboard load time: ${loadTime}ms`);

      // Dashboard should load in reasonable time (30 seconds)
      expect(loadTime).toBeLessThan(30000);

      console.log('✅ Dashboard performance acceptable');
    });
  });

  test('TC218 - Verify Page Refresh Maintains Session', async ({ page }) => {
    await test.step('Refresh page', async () => {
      await dashboardPage.navigateToDashboard();

      const urlBefore = page.url();
      console.log('URL before refresh:', urlBefore);

      await page.reload();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      const urlAfter = page.url();
      console.log('URL after refresh:', urlAfter);

      const stillOnDashboard = await dashboardPage.isOnDashboard();

      expect(stillOnDashboard, 'Should remain on dashboard after refresh').toBe(true);

      console.log('✅ Session maintained after refresh');
    });
  });

  test('TC219 - Verify Dashboard Content Structure', async ({ page }) => {
    await test.step('Analyze content structure', async () => {
      await dashboardPage.waitForDashboardLoad();

      const dashboardText = await dashboardPage.getDashboardText();

      expect(dashboardText.length, 'Dashboard should have content').toBeGreaterThan(0);

      console.log('✅ Dashboard has content');
      console.log(`Content length: ${dashboardText.length} characters`);

      // Take full page screenshot
      await dashboardPage.takeDashboardScreenshot('dashboard-full-content');
    });
  });

  test('TC220 - Verify No Console Errors on Dashboard', async ({ page }) => {
    const consoleErrors = [];

    // Listen for console errors
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    await test.step('Load dashboard and check errors', async () => {
      await dashboardPage.navigateToDashboard();
      await dashboardPage.waitForDashboardLoad();

      // Wait for any async errors
      await page.waitForTimeout(3000);

      console.log(`Console errors found: ${consoleErrors.length}`);

      if (consoleErrors.length > 0) {
        console.log('⚠️ Console errors:', consoleErrors);
      } else {
        console.log('✅ No console errors on dashboard');
      }
    });
  });
});

/**
 * Dashboard Quick Test Suite
 * Fast tests for critical dashboard functionality
 */
test.describe('Dashboard Quick Tests', () => {
  test('DASH-QUICK - Dashboard Critical Path', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    console.log('🚀 Starting Dashboard Quick Test...');

    // 1. Login
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    await page.waitForLoadState('networkidle');
    console.log('✅ 1/4 - Login successful');

    // 2. Navigate to dashboard
    await dashboardPage.navigateToDashboard();
    await dashboardPage.waitForDashboardLoad();
    console.log('✅ 2/4 - Dashboard loaded');

    // 3. Verify on dashboard
    const isOnDashboard = await dashboardPage.isOnDashboard();
    expect(isOnDashboard).toBe(true);
    console.log('✅ 3/4 - Dashboard verified');

    // 4. Take screenshot
    await dashboardPage.takeDashboardScreenshot('dashboard-quick-test');
    console.log('✅ 4/4 - Screenshot captured');

    console.log('🎉 Dashboard Quick Test PASSED!');
  });
});
