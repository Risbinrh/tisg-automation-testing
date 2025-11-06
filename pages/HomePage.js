const { BasePage } = require('./BasePage');

/**
 * Home Page Object Model
 * Handles all home page interactions after login
 */
class HomePage extends BasePage {
  constructor(page) {
    super(page);

    // Selectors
    this.selectors = {
      // Navigation elements
      logo: 'img[alt*="Independent"], a.logo, .site-logo',
      searchIcon: 'button[aria-label*="search"], .search-icon, button:has-text("Search")',
      menuButton: 'button[aria-label*="menu"], .menu-button, button.hamburger',

      // User account elements
      userMenu: '[data-testid="user-menu"], .user-menu, button:has-text("Account")',
      profileLink: 'a:has-text("Profile"), a[href*="profile"]',
      settingsLink: 'a:has-text("Settings"), a[href*="settings"]',
      logoutButton: 'button:has-text("Log out"), a:has-text("Log out")',

      // Content elements
      articles: 'article, .article, .post',
      articleTitle: 'h1, h2, .article-title, .post-title',
      articleImage: 'article img, .article-image',

      // Categories/Navigation
      categoryLinks: 'nav a, .category-link',
      newsLink: 'a:has-text("News")',
      opinionLink: 'a:has-text("Opinion")',

      // Footer
      footer: 'footer',
      socialLinks: 'footer a[href*="facebook"], footer a[href*="twitter"], footer a[href*="instagram"]',
    };
  }

  /**
   * Navigate to home page
   */
  async navigateToHome() {
    await this.navigate(process.env.BASE_URL);
    await this.waitForPageLoad();
  }

  /**
   * Check if user is logged in
   * @returns {Promise<boolean>}
   */
  async isUserLoggedIn() {
    try {
      const userMenuVisible = await this.isVisible(this.selectors.userMenu);
      const logoutVisible = await this.isVisible(this.selectors.logoutButton);
      return userMenuVisible || logoutVisible;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get all article titles on the page
   * @returns {Promise<string[]>}
   */
  async getArticleTitles() {
    try {
      await this.page.waitForSelector(this.selectors.articleTitle, {
        timeout: 10000
      });
      const titles = await this.page.$$eval(
        this.selectors.articleTitle,
        elements => elements.map(el => el.textContent.trim())
      );
      return titles;
    } catch (error) {
      console.log('No articles found');
      return [];
    }
  }

  /**
   * Click on first article
   */
  async clickFirstArticle() {
    await this.page.waitForSelector(this.selectors.articles, {
      timeout: 10000
    });
    const firstArticle = this.page.locator(this.selectors.articles).first();
    await firstArticle.click();
    await this.waitForPageLoad();
  }

  /**
   * Search for content
   * @param {string} query - Search query
   */
  async search(query) {
    try {
      await this.click(this.selectors.searchIcon);
      await this.page.fill('input[type="search"], input[name="search"]', query);
      await this.pressKey('Enter');
      await this.waitForPageLoad();
    } catch (error) {
      console.log('Search failed:', error.message);
    }
  }

  /**
   * Open user menu
   */
  async openUserMenu() {
    await this.click(this.selectors.userMenu);
    await this.page.waitForTimeout(500); // Wait for menu animation
  }

  /**
   * Navigate to category
   * @param {string} category - Category name (News, Opinion, etc.)
   */
  async navigateToCategory(category) {
    try {
      await this.page.click(`a:has-text("${category}")`);
      await this.waitForPageLoad();
    } catch (error) {
      console.log(`Category ${category} not found`);
    }
  }

  /**
   * Check if page loaded correctly
   * @returns {Promise<boolean>}
   */
  async isPageLoaded() {
    try {
      await this.page.waitForSelector(this.selectors.logo, {
        timeout: 10000,
        state: 'visible'
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get page header text
   * @returns {Promise<string>}
   */
  async getHeaderText() {
    try {
      const header = await this.page.locator('h1').first().textContent();
      return header.trim();
    } catch (error) {
      return '';
    }
  }

  /**
   * Scroll to footer
   */
  async scrollToFooter() {
    await this.scrollToElement(this.selectors.footer);
  }

  /**
   * Check if article exists
   * @returns {Promise<boolean>}
   */
  async hasArticles() {
    return await this.isVisible(this.selectors.articles);
  }
}

module.exports = { HomePage };
