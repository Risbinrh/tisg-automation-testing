/**
 * Helper Utilities
 * Common helper functions used across tests
 */

const fs = require('fs');
const path = require('path');

/**
 * Wait for specified time
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise}
 */
async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate random email
 * @returns {string}
 */
function generateRandomEmail() {
  const timestamp = Date.now();
  return `test_${timestamp}@example.com`;
}

/**
 * Generate random password
 * @param {number} length - Password length
 * @returns {string}
 */
function generateRandomPassword(length = 12) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}

/**
 * Get current date in YYYY-MM-DD format
 * @returns {string}
 */
function getCurrentDate() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

/**
 * Get current timestamp
 * @returns {string}
 */
function getTimestamp() {
  return new Date().toISOString().replace(/:/g, '-').split('.')[0];
}

/**
 * Create directory if it doesn't exist
 * @param {string} dirPath - Directory path
 */
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Save screenshot with timestamp
 * @param {Page} page - Playwright page object
 * @param {string} name - Screenshot name
 */
async function takeTimestampedScreenshot(page, name) {
  const timestamp = getTimestamp();
  const screenshotDir = 'test-results/screenshots';
  ensureDirectoryExists(screenshotDir);

  const filename = `${name}_${timestamp}.png`;
  const filepath = path.join(screenshotDir, filename);

  await page.screenshot({
    path: filepath,
    fullPage: true
  });

  console.log(`📸 Screenshot saved: ${filename}`);
  return filepath;
}

/**
 * Get random element from array
 * @param {Array} array - Array to pick from
 * @returns {*}
 */
function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Retry function with exponential backoff
 * @param {Function} fn - Function to retry
 * @param {number} maxRetries - Maximum number of retries
 * @param {number} delay - Initial delay in ms
 * @returns {Promise}
 */
async function retryWithBackoff(fn, maxRetries = 3, delay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      const waitTime = delay * Math.pow(2, i);
      console.log(`Retry ${i + 1}/${maxRetries} after ${waitTime}ms...`);
      await wait(waitTime);
    }
  }
}

/**
 * Check if element exists without throwing error
 * @param {Page} page - Playwright page
 * @param {string} selector - Element selector
 * @returns {Promise<boolean>}
 */
async function elementExists(page, selector) {
  try {
    await page.waitForSelector(selector, { timeout: 5000, state: 'attached' });
    return true;
  } catch {
    return false;
  }
}

/**
 * Scroll to bottom of page
 * @param {Page} page - Playwright page
 */
async function scrollToBottom(page) {
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
}

/**
 * Get all console messages
 * @param {Page} page - Playwright page
 * @returns {Array}
 */
function captureConsoleLogs(page) {
  const logs = [];

  page.on('console', msg => {
    logs.push({
      type: msg.type(),
      text: msg.text(),
      timestamp: new Date().toISOString()
    });
  });

  return logs;
}

/**
 * Generate test data
 * @returns {Object}
 */
function generateTestData() {
  return {
    email: generateRandomEmail(),
    password: generateRandomPassword(),
    timestamp: getTimestamp(),
    date: getCurrentDate()
  };
}

/**
 * Format duration in milliseconds to readable string
 * @param {number} ms - Duration in milliseconds
 * @returns {string}
 */
function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(2)}s`;
  return `${(ms / 60000).toFixed(2)}m`;
}

/**
 * Log test step
 * @param {string} step - Step description
 * @param {string} status - Status (success, error, info)
 */
function logStep(step, status = 'info') {
  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️'
  };

  const icon = icons[status] || 'ℹ️';
  console.log(`${icon} ${step}`);
}

/**
 * Get viewport sizes for responsive testing
 * @returns {Object}
 */
function getViewportSizes() {
  return {
    mobile: { width: 375, height: 667 },
    tablet: { width: 768, height: 1024 },
    laptop: { width: 1366, height: 768 },
    desktop: { width: 1920, height: 1080 }
  };
}

module.exports = {
  wait,
  generateRandomEmail,
  generateRandomPassword,
  getCurrentDate,
  getTimestamp,
  ensureDirectoryExists,
  takeTimestampedScreenshot,
  getRandomElement,
  retryWithBackoff,
  elementExists,
  scrollToBottom,
  captureConsoleLogs,
  generateTestData,
  formatDuration,
  logStep,
  getViewportSizes
};
