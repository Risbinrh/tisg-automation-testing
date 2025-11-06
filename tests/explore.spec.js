const { test } = require('@playwright/test');
require('dotenv').config();

/**
 * Exploration Test - To find correct selectors
 */

test('Explore Website Structure', async ({ page }) => {
  console.log('🔍 Starting website exploration...');

  // Navigate to website
  await page.goto(process.env.BASE_URL);
  await page.waitForLoadState('networkidle');

  // Take initial screenshot
  await page.screenshot({
    path: 'test-results/screenshots/01-homepage.png',
    fullPage: true
  });
  console.log('✅ Homepage screenshot taken');

  // Get page HTML to analyze
  const pageContent = await page.content();
  console.log('Page Title:', await page.title());
  console.log('Current URL:', page.url());

  // Look for sign-in/login buttons
  console.log('\n🔍 Looking for Sign In buttons...');

  const signInSelectors = [
    'a:has-text("Sign in")',
    'button:has-text("Sign in")',
    'a:has-text("Log in")',
    'button:has-text("Log in")',
    'a:has-text("Login")',
    '[href*="login"]',
    '[href*="signin"]',
    '[href*="auth"]',
    '.signin',
    '.login',
    '#signin',
    '#login'
  ];

  for (const selector of signInSelectors) {
    try {
      const element = await page.locator(selector).first();
      const count = await page.locator(selector).count();
      if (count > 0) {
        const text = await element.textContent();
        const href = await element.getAttribute('href');
        console.log(`✅ Found: "${selector}" - Text: "${text?.trim()}" - Href: "${href}"`);
      }
    } catch (e) {
      // Skip
    }
  }

  // Try to find and click sign in
  console.log('\n🔍 Attempting to navigate to login page...');

  try {
    // Try multiple methods to find login
    const loginLink = page.locator('a').filter({ hasText: /sign in|log in|login/i }).first();
    const count = await loginLink.count();

    if (count > 0) {
      console.log('✅ Found login link, clicking...');
      await loginLink.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);

      await page.screenshot({
        path: 'test-results/screenshots/02-login-page.png',
        fullPage: true
      });
      console.log('✅ Login page screenshot taken');
      console.log('Login Page URL:', page.url());

      // Now find email and password fields
      console.log('\n🔍 Looking for email input fields...');

      const emailSelectors = [
        'input[type="email"]',
        'input[name="email"]',
        'input[name="username"]',
        'input[name="user"]',
        'input[placeholder*="email" i]',
        'input[placeholder*="mail" i]',
        'input[id*="email"]',
        'input[id*="user"]',
        '#email',
        '#username',
        '.email-input',
        '[name="login"]'
      ];

      for (const selector of emailSelectors) {
        try {
          const count = await page.locator(selector).count();
          if (count > 0) {
            const placeholder = await page.locator(selector).first().getAttribute('placeholder');
            const name = await page.locator(selector).first().getAttribute('name');
            const id = await page.locator(selector).first().getAttribute('id');
            const type = await page.locator(selector).first().getAttribute('type');
            console.log(`✅ Found email field: "${selector}"`);
            console.log(`   - Name: "${name}", ID: "${id}", Type: "${type}", Placeholder: "${placeholder}"`);
          }
        } catch (e) {
          // Skip
        }
      }

      console.log('\n🔍 Looking for password input fields...');

      const passwordSelectors = [
        'input[type="password"]',
        'input[name="password"]',
        'input[name="pass"]',
        'input[placeholder*="password" i]',
        'input[id*="password"]',
        '#password',
        '.password-input'
      ];

      for (const selector of passwordSelectors) {
        try {
          const count = await page.locator(selector).count();
          if (count > 0) {
            const name = await page.locator(selector).first().getAttribute('name');
            const id = await page.locator(selector).first().getAttribute('id');
            console.log(`✅ Found password field: "${selector}"`);
            console.log(`   - Name: "${name}", ID: "${id}"`);
          }
        } catch (e) {
          // Skip
        }
      }

      console.log('\n🔍 Looking for submit buttons...');

      const submitSelectors = [
        'button[type="submit"]',
        'input[type="submit"]',
        'button:has-text("Sign in")',
        'button:has-text("Log in")',
        'button:has-text("Login")',
        '.submit-button',
        '.login-button'
      ];

      for (const selector of submitSelectors) {
        try {
          const count = await page.locator(selector).count();
          if (count > 0) {
            const text = await page.locator(selector).first().textContent();
            console.log(`✅ Found submit button: "${selector}" - Text: "${text?.trim()}"`);
          }
        } catch (e) {
          // Skip
        }
      }

      // Print all input fields on the page
      console.log('\n🔍 All input fields on login page:');
      const allInputs = await page.$$('input');
      for (let i = 0; i < allInputs.length; i++) {
        const input = allInputs[i];
        const type = await input.getAttribute('type');
        const name = await input.getAttribute('name');
        const id = await input.getAttribute('id');
        const className = await input.getAttribute('class');
        const placeholder = await input.getAttribute('placeholder');
        console.log(`Input ${i + 1}: type="${type}", name="${name}", id="${id}", class="${className}", placeholder="${placeholder}"`);
      }

      // Print all buttons
      console.log('\n🔍 All buttons on login page:');
      const allButtons = await page.$$('button');
      for (let i = 0; i < allButtons.length; i++) {
        const button = allButtons[i];
        const type = await button.getAttribute('type');
        const text = await button.textContent();
        const className = await button.getAttribute('class');
        console.log(`Button ${i + 1}: type="${type}", text="${text?.trim()}", class="${className}"`);
      }

    } else {
      console.log('❌ Could not find login link');
    }
  } catch (error) {
    console.log('❌ Error:', error.message);
  }

  console.log('\n✅ Exploration complete! Check screenshots in test-results/screenshots/');
});
