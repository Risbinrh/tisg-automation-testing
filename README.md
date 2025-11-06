# The Independent Singapore - Automated Testing Suite 🚀

Comprehensive automated testing suite for [The Independent Singapore](https://theindependent.site/) website using Playwright.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Scenarios](#test-scenarios)
- [Test Reports](#test-reports)
- [CI/CD Integration](#cicd-integration)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

This project contains automated end-to-end tests for The Independent Singapore website, focusing on:

- **Authentication**: Login, logout, session management
- **Navigation**: Homepage, article browsing, categories
- **Functionality**: Search, content loading, responsive design
- **Smoke Tests**: Quick critical path validation

**Technology Stack:**
- **Playwright** - Modern browser automation
- **JavaScript/Node.js** - Programming language
- **Page Object Model** - Design pattern for maintainability
- **Dotenv** - Environment variable management

---

## 📁 Project Structure

```
tisg_site/
├── tests/                      # Test files
│   ├── auth.spec.js           # Authentication tests (7 test cases)
│   ├── homepage.spec.js       # Homepage tests (8 test cases)
│   └── smoke.spec.js          # Smoke tests (6 test cases)
├── pages/                      # Page Object Models
│   ├── BasePage.js            # Base class with common methods
│   ├── LoginPage.js           # Login page interactions
│   └── HomePage.js            # Homepage interactions
├── fixtures/                   # Test data
├── utils/                      # Helper utilities
├── test-results/              # Test execution results
│   └── screenshots/           # Test screenshots
├── playwright-report/         # HTML test reports
├── playwright.config.js       # Playwright configuration
├── package.json              # Project dependencies
├── .env                      # Environment variables (credentials)
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

---

## ✅ Prerequisites

Before running the tests, ensure you have:

1. **Node.js** (v18 or higher)
   ```bash
   node --version  # Should show v18.x or higher
   ```

2. **npm** (comes with Node.js)
   ```bash
   npm --version   # Should show v9.x or higher
   ```

3. **Git** (optional, for version control)
   ```bash
   git --version
   ```

---

## 🔧 Installation

### 1. Navigate to Project Directory

```bash
cd "/home/user/Music/automation tester/tisg_site"
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - Playwright testing framework
- `dotenv` - Environment variable loader
- `@faker-js/faker` - Test data generator

### 3. Install Playwright Browsers

```bash
npx playwright install chromium
```

Or install all browsers:
```bash
npx playwright install
```

---

## ⚙️ Configuration

### Environment Variables (.env)

The `.env` file contains sensitive configuration:

```env
# Base URL
BASE_URL=https://theindependent.site/

# Test Credentials
TEST_EMAIL=kumaran@theindependent.sg
TEST_PASSWORD=Password123!

# Browser Settings
HEADLESS=false
SLOW_MO=500

# Timeouts
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
```

**⚠️ IMPORTANT**: Never commit `.env` file to version control!

### Playwright Configuration (playwright.config.js)

Key settings:
- **Timeout**: 60 seconds per test
- **Retries**: 1 retry on failure
- **Screenshots**: Captured on failure
- **Videos**: Recorded on failure
- **Browsers**: Chromium (Chrome) enabled by default

---

## 🚀 Running Tests

### Quick Start - Smoke Tests (Recommended First Run)

```bash
npm run test:smoke
```

This runs critical path tests to ensure everything works.

### Run All Tests

```bash
npm test
```

### Run Tests with Visible Browser (Headed Mode)

```bash
npm run test:headed
```

### Run Specific Test Suite

```bash
# Authentication tests only
npm run test:auth

# Homepage tests only
npm run test:homepage

# Smoke tests only
npm run test:smoke
```

### Debug Mode (Interactive)

```bash
npm run test:debug
```

### UI Mode (Visual Test Runner)

```bash
npm run test:ui
```

This opens Playwright's interactive UI where you can:
- See all tests
- Run tests individually
- Watch tests execute
- Debug step-by-step

### Run Specific Test File

```bash
npx playwright test tests/auth.spec.js
```

### Run Specific Test by Name

```bash
npx playwright test -g "Valid Login"
```

### Run Tests in Specific Browser

```bash
npm run test:chromium
```

### View Test Report

```bash
npm run report
```

---

## 📝 Test Scenarios

### Authentication Tests (auth.spec.js)

| Test ID | Test Name | Description |
|---------|-----------|-------------|
| TC001 | Valid Login with Correct Credentials | Verifies successful login |
| TC002 | Invalid Login with Wrong Password | Tests error handling |
| TC003 | Invalid Login with Wrong Email | Tests validation |
| TC004 | Login with Empty Fields | Tests form validation |
| TC005 | Login and Logout Flow | Complete auth cycle |
| TC006 | Session Persistence Check | Verify session maintained |
| TC007 | Login Form Validation | Form field checks |

**Run**: `npm run test:auth`

### Homepage Tests (homepage.spec.js)

| Test ID | Test Name | Description |
|---------|-----------|-------------|
| TC101 | Verify Home Page Loads After Login | Page loading check |
| TC102 | Verify Articles Are Displayed | Content visibility |
| TC103 | Verify User is Logged In | Login state check |
| TC104 | Click on First Article | Navigation test |
| TC105 | Navigation Functionality | Category navigation |
| TC106 | Scroll Through Page | Scrolling behavior |
| TC107 | Search Functionality | Search feature test |
| TC108 | Page Responsiveness Check | Multiple viewports |

**Run**: `npm run test:homepage`

### Smoke Tests (smoke.spec.js)

| Test ID | Test Name | Description |
|---------|-----------|-------------|
| SMOKE-001 | Website is Accessible | Basic connectivity |
| SMOKE-002 | Login Functionality Works | Auth quick check |
| SMOKE-003 | Critical Page Elements Load | Key elements visible |
| SMOKE-004 | Navigation Works | Basic navigation |
| SMOKE-005 | No Console Errors | Console error check |
| SMOKE-006 | Page Performance Check | Load time measurement |
| QUICK-SMOKE | All Critical Functions | 1-minute full check |

**Run**: `npm run test:smoke`

---

## 📊 Test Reports

### HTML Report

After test execution, view the report:

```bash
npm run report
```

The report includes:
- Test results (Pass/Fail)
- Execution time
- Screenshots
- Error messages
- Video recordings (if enabled)

### Screenshots

Automatically captured on test failure:
- Location: `test-results/screenshots/`
- Format: PNG
- Full page or viewport based on configuration

### Console Output

During test run, you'll see:
- ✅ Success messages
- ❌ Failure messages
- ⚠️ Warnings
- 📊 Test statistics

---

## 🔄 CI/CD Integration

### GitHub Actions

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3

    - uses: actions/setup-node@v3
      with:
        node-version: 18

    - name: Install dependencies
      run: npm ci

    - name: Install Playwright Browsers
      run: npx playwright install --with-deps

    - name: Run Smoke Tests
      run: npm run test:smoke

    - name: Run All Tests
      run: npm test

    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

### Environment Variables in CI

Add these secrets in GitHub/GitLab:
- `TEST_EMAIL`
- `TEST_PASSWORD`
- `BASE_URL`

---

## 🛠️ Troubleshooting

### Common Issues

#### 1. "Browser not found" Error

**Solution:**
```bash
npx playwright install chromium
```

#### 2. Tests Timeout

**Solution:**
- Increase timeout in `playwright.config.js`
- Check internet connection
- Verify website is accessible

#### 3. Login Tests Failing

**Solution:**
- Verify credentials in `.env` file
- Check if website structure changed
- Run in headed mode to see what's happening:
  ```bash
  npm run test:headed
  ```

#### 4. "Cannot find module" Error

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

#### 5. Selector Not Found

**Solution:**
- Use Playwright Inspector:
  ```bash
  npm run codegen
  ```
- Update selectors in Page Object Model files

### Debug Tips

1. **Run in Headed Mode**: See browser actions
   ```bash
   npm run test:headed
   ```

2. **Use Debug Mode**: Step through tests
   ```bash
   npm run test:debug
   ```

3. **Use UI Mode**: Visual test runner
   ```bash
   npm run test:ui
   ```

4. **Add Slow Motion**: See actions clearly
   - Set `SLOW_MO=1000` in `.env`

5. **Check Screenshots**: Review failure screenshots
   - Location: `test-results/screenshots/`

6. **View Traces**: Detailed execution trace
   ```bash
   npx playwright show-trace trace.zip
   ```

---

## 📚 Additional Commands

### Code Generation (Record Actions)

```bash
npm run codegen
```

This opens a browser where you can:
- Navigate the website
- Playwright records your actions
- Generates test code automatically

### Update Playwright

```bash
npm install -D @playwright/test@latest
npx playwright install
```

### Clear Test Results

```bash
rm -rf test-results playwright-report
```

---

## 🎯 Best Practices

1. **Always run smoke tests first**
   ```bash
   npm run test:smoke
   ```

2. **Use Page Object Model** - Don't write selectors in test files

3. **Take screenshots** - Especially on failures

4. **Use meaningful test names** - Clear descriptions

5. **Keep tests independent** - Each test should run standalone

6. **Use environment variables** - Never hardcode credentials

7. **Run tests in CI/CD** - Automate execution

8. **Review test reports** - Check for flaky tests

9. **Update selectors regularly** - When UI changes

10. **Document test cases** - Maintain test documentation

---

## 📞 Support

For issues or questions:
1. Check test reports: `npm run report`
2. Review screenshots in `test-results/screenshots/`
3. Run in debug mode: `npm run test:debug`
4. Check Playwright docs: https://playwright.dev/

---

## 📄 License

ISC

---

## ✨ Quick Reference

```bash
# First time setup
npm install
npx playwright install chromium

# Run tests
npm run test:smoke        # Quick check (recommended first)
npm run test:headed       # See browser
npm run test:auth         # Login tests
npm run test:homepage     # Homepage tests
npm test                  # All tests

# Debug & Reports
npm run test:debug        # Debug mode
npm run test:ui           # UI mode
npm run report            # View HTML report
npm run codegen           # Record actions

# Maintenance
npm run install:browsers  # Reinstall browsers
```

---

**Happy Testing! 🎉**
