const { BasePage } = require('./BasePage');

/**
 * Dashboard Page Object Model
 * Handles all dashboard page interactions after login
 */
class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // Selectors
    this.selectors = {
      // Dashboard main elements
      dashboardTitle: 'h1:has-text("Dashboard"), h2:has-text("Dashboard"), .dashboard-title',
      welcomeMessage: '.welcome-message, h1, h2, [class*="welcome"]',

      // Navigation menu
      navigationMenu: 'nav, .navigation, .menu, [role="navigation"]',
      homeLink: 'a[href="/"], a[href="/home"], a:has-text("Home")',
      dashboardLink: 'a[href="/dashboard"], a[href="/app"], a:has-text("Dashboard")',
      profileLink: 'a[href="/profile"], a:has-text("Profile")',
      settingsLink: 'a[href="/settings"], a:has-text("Settings")',

      // User profile section
      userProfile: '.user-profile, [data-testid="user-profile"], .profile-section',
      userName: '.user-name, .username, [data-testid="username"]',
      userEmail: '.user-email, [data-testid="email"]',
      userAvatar: 'img[alt*="avatar"], img[alt*="profile"], .avatar',

      // Dashboard widgets/cards
      statsCards: '.card, .widget, .stat-card, [class*="card"]',
      statsNumbers: '.stat-number, .count, [class*="count"]',

      // Activity feed
      activityFeed: '.activity, .feed, .recent-activity, [class*="activity"]',
      activityItems: '.activity-item, .feed-item, li',

      // Charts/Analytics (if available)
      charts: 'canvas, .chart, [id*="chart"]',

      // Quick actions
      createButton: 'button:has-text("Create"), button:has-text("New"), a:has-text("Create")',
      uploadButton: 'button:has-text("Upload"), button:has-text("Add")',

      // Search
      searchBox: 'input[type="search"], input[placeholder*="Search" i], input[name="search"]',

      // Notifications
      notificationBell: 'button[aria-label*="notification"], .notification-icon, button:has(svg):has-text("notification")',
      notificationBadge: '.badge, .notification-count, [class*="badge"]',

      // User menu
      userMenuButton: 'button:has-text("Account"), button[aria-label*="user"], [data-testid="user-menu"]',
      userMenuDropdown: '[role="menu"], .dropdown-menu, .user-menu-dropdown',
      logoutOption: 'button:has-text("Log out"), a:has-text("Log out"), [role="menuitem"]:has-text("Logout")',

      // Content area
      mainContent: 'main, [role="main"], .main-content, .dashboard-content',

      // Loading indicators
      loader: '.loader, .spinner, [class*="loading"]',

      // Empty state
      emptyState: '.empty-state, .no-data, [class*="empty"]',
    };
  }

  /**
   * Navigate to dashboard
   */
  async navigateToDashboard() {
    await this.navigate(process.env.BASE_URL + '/app');
    await this.waitForPageLoad();
  }

  /**
   * Check if on dashboard page
   * @returns {Promise<boolean>}
   */
  async isOnDashboard() {
    try {
      const currentUrl = this.page.url();
      const onDashboard = currentUrl.includes('/app') ||
                          currentUrl.includes('/dashboard') ||
                          currentUrl.includes('/home');

      if (onDashboard) {
        console.log('✅ On dashboard page:', currentUrl);
      }

      return onDashboard;
    } catch (error) {
      return false;
    }
  }

  /**
   * Wait for dashboard to load
   */
  async waitForDashboardLoad() {
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.waitForTimeout(2000); // Extra wait for dynamic content
    console.log('✅ Dashboard loaded');
  }

  /**
   * Get dashboard title
   * @returns {Promise<string>}
   */
  async getDashboardTitle() {
    try {
      const title = await this.page.title();
      return title;
    } catch (error) {
      return '';
    }
  }

  /**
   * Check if welcome message is visible
   * @returns {Promise<boolean>}
   */
  async hasWelcomeMessage() {
    return await this.isVisible(this.selectors.welcomeMessage);
  }

  /**
   * Get welcome message text
   * @returns {Promise<string|null>}
   */
  async getWelcomeMessage() {
    try {
      const hasMessage = await this.hasWelcomeMessage();
      if (hasMessage) {
        return await this.getText(this.selectors.welcomeMessage);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Check if navigation menu is visible
   * @returns {Promise<boolean>}
   */
  async hasNavigationMenu() {
    return await this.isVisible(this.selectors.navigationMenu);
  }

  /**
   * Navigate to profile
   */
  async goToProfile() {
    try {
      await this.click(this.selectors.profileLink);
      await this.waitForPageLoad();
      console.log('✅ Navigated to profile');
    } catch (error) {
      console.log('⚠️ Profile link not found');
    }
  }

  /**
   * Navigate to settings
   */
  async goToSettings() {
    try {
      await this.click(this.selectors.settingsLink);
      await this.waitForPageLoad();
      console.log('✅ Navigated to settings');
    } catch (error) {
      console.log('⚠️ Settings link not found');
    }
  }

  /**
   * Search on dashboard
   * @param {string} query - Search query
   */
  async search(query) {
    try {
      const hasSearch = await this.isVisible(this.selectors.searchBox);
      if (hasSearch) {
        await this.fill(this.selectors.searchBox, query);
        await this.pressKey('Enter');
        await this.page.waitForTimeout(2000);
        console.log(`✅ Searched for: ${query}`);
        return true;
      }
      return false;
    } catch (error) {
      console.log('⚠️ Search not available');
      return false;
    }
  }

  /**
   * Check if user profile section exists
   * @returns {Promise<boolean>}
   */
  async hasUserProfile() {
    return await this.isVisible(this.selectors.userProfile) ||
           await this.isVisible(this.selectors.userName) ||
           await this.isVisible(this.selectors.userEmail);
  }

  /**
   * Get user name from dashboard
   * @returns {Promise<string|null>}
   */
  async getUserName() {
    try {
      const hasName = await this.isVisible(this.selectors.userName);
      if (hasName) {
        return await this.getText(this.selectors.userName);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Check if stats/cards are displayed
   * @returns {Promise<boolean>}
   */
  async hasStatsCards() {
    try {
      const count = await this.page.locator(this.selectors.statsCards).count();
      return count > 0;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get number of stats cards
   * @returns {Promise<number>}
   */
  async getStatsCardsCount() {
    try {
      return await this.page.locator(this.selectors.statsCards).count();
    } catch (error) {
      return 0;
    }
  }

  /**
   * Check if activity feed exists
   * @returns {Promise<boolean>}
   */
  async hasActivityFeed() {
    return await this.isVisible(this.selectors.activityFeed);
  }

  /**
   * Get activity items count
   * @returns {Promise<number>}
   */
  async getActivityItemsCount() {
    try {
      const feedVisible = await this.hasActivityFeed();
      if (feedVisible) {
        return await this.page.locator(this.selectors.activityItems).count();
      }
      return 0;
    } catch (error) {
      return 0;
    }
  }

  /**
   * Check notifications
   * @returns {Promise<boolean>}
   */
  async hasNotifications() {
    return await this.isVisible(this.selectors.notificationBell);
  }

  /**
   * Click notification bell
   */
  async clickNotifications() {
    try {
      await this.click(this.selectors.notificationBell);
      await this.page.waitForTimeout(1000);
      console.log('✅ Clicked notifications');
    } catch (error) {
      console.log('⚠️ Notifications not available');
    }
  }

  /**
   * Get notification count
   * @returns {Promise<number>}
   */
  async getNotificationCount() {
    try {
      const hasBadge = await this.isVisible(this.selectors.notificationBadge);
      if (hasBadge) {
        const text = await this.getText(this.selectors.notificationBadge);
        return parseInt(text) || 0;
      }
      return 0;
    } catch (error) {
      return 0;
    }
  }

  /**
   * Open user menu
   */
  async openUserMenu() {
    try {
      await this.click(this.selectors.userMenuButton);
      await this.page.waitForTimeout(1000);
      console.log('✅ Opened user menu');
    } catch (error) {
      console.log('⚠️ User menu not found');
    }
  }

  /**
   * Logout from dashboard
   */
  async logout() {
    try {
      // Try direct logout button first
      const hasLogout = await this.isVisible(this.selectors.logoutOption);
      if (hasLogout) {
        await this.click(this.selectors.logoutOption);
        await this.waitForPageLoad();
        console.log('✅ Logged out');
        return true;
      }

      // Try opening user menu first
      await this.openUserMenu();
      await this.page.waitForTimeout(1000);

      const hasLogoutInMenu = await this.isVisible(this.selectors.logoutOption);
      if (hasLogoutInMenu) {
        await this.click(this.selectors.logoutOption);
        await this.waitForPageLoad();
        console.log('✅ Logged out from menu');
        return true;
      }

      return false;
    } catch (error) {
      console.log('❌ Logout failed:', error.message);
      return false;
    }
  }

  /**
   * Check if main content is loaded
   * @returns {Promise<boolean>}
   */
  async hasMainContent() {
    return await this.isVisible(this.selectors.mainContent);
  }

  /**
   * Check if loading indicator is shown
   * @returns {Promise<boolean>}
   */
  async isLoading() {
    return await this.isVisible(this.selectors.loader);
  }

  /**
   * Wait for loading to complete
   */
  async waitForLoadingComplete() {
    try {
      // Wait for loader to disappear
      await this.page.waitForSelector(this.selectors.loader, {
        state: 'hidden',
        timeout: 30000
      });
      console.log('✅ Loading complete');
    } catch (error) {
      // Loader might not exist or already hidden
      console.log('ℹ️ No loader found or already hidden');
    }
  }

  /**
   * Check if empty state is shown
   * @returns {Promise<boolean>}
   */
  async hasEmptyState() {
    return await this.isVisible(this.selectors.emptyState);
  }

  /**
   * Get all visible text on dashboard
   * @returns {Promise<string>}
   */
  async getDashboardText() {
    try {
      return await this.page.textContent('body');
    } catch (error) {
      return '';
    }
  }

  /**
   * Take dashboard screenshot
   * @param {string} name - Screenshot name
   */
  async takeDashboardScreenshot(name = 'dashboard') {
    await this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true
    });
    console.log(`📸 Dashboard screenshot saved: ${name}.png`);
  }
}

module.exports = { DashboardPage };
