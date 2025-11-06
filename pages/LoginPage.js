const { BasePage } = require('./BasePage');

/**
 * Login Page Object Model
 * Handles all login page interactions
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Selectors - Updated based on actual website structure
    this.selectors = {
      // Sign In button on homepage
      signInButton: 'a:has-text("Sign In")',

      // Login form elements (website uses 'username' field, not 'email')
      emailInput: '#username',
      passwordInput: '#password',
      loginButton: 'button[type="submit"]:has-text("Sign in")',

      // Error messages
      errorMessage: '.error, .alert-danger, [role="alert"], .error-message, .text-red-500, .text-red-600',

      // Success indicators (after login)
      userMenu: 'button:has-text("Account"), a:has-text("Profile"), button[aria-label*="user"], button[aria-label*="account"]',
      welcomeMessage: ':has-text("Welcome")',
      logoutButton: 'button:has-text("Log out"), a:has-text("Log out"), button:has-text("Sign out"), a:has-text("Sign Out")',

      // Additional elements
      rememberMeCheckbox: '#remember-me',
      forgotPasswordLink: 'a:has-text("Forgot password")',

      // Dashboard/Home indicator
      dashboardIndicator: 'a[href="/dashboard"], a[href="/home"], h1:has-text("Dashboard")',
    };
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.navigate(process.env.BASE_URL);

    // Wait for page to load
    await this.waitForPageLoad();

    // Try to find and click Sign In button
    try {
      await this.page.waitForSelector(this.selectors.signInButton, {
        timeout: 10000,
        state: 'visible'
      });
      await this.click(this.selectors.signInButton);
      await this.waitForPageLoad();
    } catch (error) {
      console.log('Sign in button not found or already on login page');
    }
  }

  /**
   * Fill email/username field
   * @param {string} email - Email address or username
   */
  async fillEmail(email) {
    // Use last() - second form might be the visible one
    await this.page.locator(this.selectors.emailInput).last().fill(email);
    console.log(`✅ Filled username: ${email}`);
  }

  /**
   * Fill password field
   * @param {string} password - Password
   */
  async fillPassword(password) {
    // Use last() - second form might be the visible one
    await this.page.locator(this.selectors.passwordInput).last().fill(password);
    console.log('✅ Filled password');
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    // Use last() - second button might be the visible one
    await this.page.locator(this.selectors.loginButton).last().click();
    console.log('✅ Clicked login button');
  }

  /**
   * Complete login flow
   * @param {string} email - Email address
   * @param {string} password - Password
   */
  async login(email, password) {
    await this.navigateToLogin();
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickLoginButton();

    // Wait for navigation after login
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  /**
   * Check if login was successful
   * @returns {Promise<boolean>}
   */
  async isLoginSuccessful() {
    try {
      // Wait a bit for navigation
      await this.page.waitForTimeout(2000);

      // Check if URL changed from login page
      const currentUrl = this.page.url();
      const notOnLoginPage = !currentUrl.includes('/login');

      // Check if we can find user menu or logout button
      const hasUserMenu = await this.isVisible(this.selectors.userMenu);
      const hasLogoutButton = await this.isVisible(this.selectors.logoutButton);
      const hasDashboard = await this.isVisible(this.selectors.dashboardIndicator);

      // Login successful if URL changed OR found user indicators
      const isSuccess = notOnLoginPage || hasUserMenu || hasLogoutButton || hasDashboard;

      if (isSuccess) {
        console.log('✅ Login verified! Current URL:', currentUrl);
      } else {
        console.log('❌ Login verification failed. Current URL:', currentUrl);
      }

      return isSuccess;
    } catch (error) {
      console.log('❌ Login check error:', error.message);
      return false;
    }
  }

  /**
   * Get error message
   * @returns {Promise<string|null>}
   */
  async getErrorMessage() {
    try {
      const isVisible = await this.isVisible(this.selectors.errorMessage);
      if (isVisible) {
        return await this.getText(this.selectors.errorMessage);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>}
   */
  async hasErrorMessage() {
    return await this.isVisible(this.selectors.errorMessage);
  }

  /**
   * Logout from the application
   */
  async logout() {
    try {
      // Try to find and click logout button
      const logoutVisible = await this.isVisible(this.selectors.logoutButton);
      if (logoutVisible) {
        await this.click(this.selectors.logoutButton);
        await this.waitForPageLoad();
        return true;
      }

      // Try clicking user menu first, then logout
      const menuVisible = await this.isVisible(this.selectors.userMenu);
      if (menuVisible) {
        await this.click(this.selectors.userMenu);
        await this.page.waitForTimeout(1000);
        await this.click(this.selectors.logoutButton);
        await this.waitForPageLoad();
        return true;
      }

      return false;
    } catch (error) {
      console.log('Logout failed:', error.message);
      return false;
    }
  }

  /**
   * Check remember me checkbox
   */
  async checkRememberMe() {
    const isVisible = await this.isVisible(this.selectors.rememberMeCheckbox);
    if (isVisible) {
      await this.page.check(this.selectors.rememberMeCheckbox);
    }
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.click(this.selectors.forgotPasswordLink);
  }

  /**
   * Wait for login form to be visible
   */
  async waitForLoginForm() {
    // Wait for elements to be attached (not necessarily visible)
    await this.page.locator(this.selectors.emailInput).first().waitFor({ state: 'attached', timeout: 15000 });
    await this.page.locator(this.selectors.passwordInput).first().waitFor({ state: 'attached', timeout: 15000 });
    await this.page.locator(this.selectors.loginButton).first().waitFor({ state: 'attached', timeout: 15000 });

    // Small wait for any animations
    await this.page.waitForTimeout(500);

    console.log('✅ Login form is ready');
  }
}

module.exports = { LoginPage };
