# Playwright Login Automation

This repository contains automated test cases for the login page at [Practice Test Automation](https://practicetestautomation.com/practice-test-login/) using Playwright.

## Features
- Positive login test (valid credentials)
- Negative login tests (invalid username, invalid password, empty fields)
- Validation of error messages and successful login
- Playwright configuration for easy setup

## Setup Instructions
1. Clone the repository:
   ```
   git clone <your-repo-url>
   cd automation_tst
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Install Playwright browsers:
   ```
   npx playwright install
   ```

## Running Tests
To execute the tests:
```
npx playwright test login.spec.js
```

To generate and view an HTML test report:
```
npx playwright test login.spec.js --reporter=html
npx playwright show-report
```

## Files
- `login.spec.js`: Contains all login test cases
- `playwright.config.js`: Playwright configuration

## Credentials Used
- Username: `student`
- Password: `Password123`

## License
MIT
