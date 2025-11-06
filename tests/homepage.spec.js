const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');
require('dotenv').config();

/**
 * Home Page Test Suite
 * Tests for home page functionality after login
 */

test.describe('Home Page Tests', () => {
  let loginPage;
  let homePage;

  // Login before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);

    // Login first
    await loginPage.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
    await page.waitForLoadState('networkidle');
  });

  test('TC101 - Verify Home Page Loads After Login', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Verify page elements are visible', async () => {
      const isLoaded = await homePage.isPageLoaded();
      expect(isLoaded, 'Home page should load successfully').toBe(true);

      // Take screenshot
      await page.screenshot({
        path: 'test-results/screenshots/homepage-loaded.png',
        fullPage: true
      });

      console.log('✅ Home page loaded successfully');
    });

    await test.step('Verify page title', async () => {
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
      console.log('Page Title:', title);
    });
  });

  test('TC102 - Verify Articles Are Displayed', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Check for articles', async () => {
      const hasArticles = await homePage.hasArticles();
      expect(hasArticles, 'Articles should be displayed on home page').toBe(true);

      // Get article titles
      const articleTitles = await homePage.getArticleTitles();
      console.log(`✅ Found ${articleTitles.length} articles`);

      if (articleTitles.length > 0) {
        console.log('Sample article titles:', articleTitles.slice(0, 3));
      }

      expect(articleTitles.length).toBeGreaterThan(0);
    });

    await page.screenshot({
      path: 'test-results/screenshots/articles-displayed.png',
      fullPage: true
    });
  });

  test('TC103 - Verify User is Logged In', async ({ page }) => {
    await test.step('Check login status', async () => {
      const isLoggedIn = await homePage.isUserLoggedIn();
      expect(isLoggedIn, 'User should be logged in').toBe(true);

      console.log('✅ User is logged in on home page');
    });

    await page.screenshot({
      path: 'test-results/screenshots/user-logged-in-homepage.png',
      fullPage: true
    });
  });

  test('TC104 - Click on First Article', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Click first article', async () => {
      const hasArticles = await homePage.hasArticles();

      if (hasArticles) {
        await homePage.clickFirstArticle();

        // Wait for article page to load
        await page.waitForLoadState('networkidle');

        // Verify navigation happened
        const currentUrl = page.url();
        expect(currentUrl).not.toBe(process.env.BASE_URL);

        console.log('✅ Successfully navigated to article:', currentUrl);

        await page.screenshot({
          path: 'test-results/screenshots/article-page.png',
          fullPage: true
        });
      } else {
        console.log('⚠️ No articles found to click');
      }
    });
  });

  test('TC105 - Navigation Functionality', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Test category navigation', async () => {
      // Try to navigate to News category
      await homePage.navigateToCategory('News');
      await page.waitForTimeout(2000);

      await page.screenshot({
        path: 'test-results/screenshots/news-category.png',
        fullPage: true
      });

      console.log('✅ Category navigation tested');
    });
  });

  test('TC106 - Scroll Through Page', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Scroll to footer', async () => {
      await homePage.scrollToFooter();
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'test-results/screenshots/footer-view.png',
        fullPage: true
      });

      console.log('✅ Successfully scrolled to footer');
    });
  });

  test('TC107 - Search Functionality', async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await homePage.navigateToHome();
    });

    await test.step('Perform search', async () => {
      await homePage.search('Singapore');
      await page.waitForTimeout(2000);

      await page.screenshot({
        path: 'test-results/screenshots/search-results.png',
        fullPage: true
      });

      console.log('✅ Search functionality tested');
    });
  });

  test('TC108 - Page Responsiveness Check', async ({ page }) => {
    await test.step('Test different viewport sizes', async () => {
      // Desktop view
      await page.setViewportSize({ width: 1920, height: 1080 });
      await homePage.navigateToHome();
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'test-results/screenshots/desktop-view.png',
        fullPage: false
      });

      // Tablet view
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'test-results/screenshots/tablet-view.png',
        fullPage: false
      });

      // Mobile view
      await page.setViewportSize({ width: 375, height: 667 });
      await page.waitForTimeout(1000);

      await page.screenshot({
        path: 'test-results/screenshots/mobile-view.png',
        fullPage: false
      });

      console.log('✅ Tested page on different viewport sizes');
    });
  });
});
