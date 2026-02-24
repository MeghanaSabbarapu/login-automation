// playwright.config.js
// Basic Playwright config for testing

module.exports = {
  use: {
    headless: true,
    baseURL: 'https://practicetestautomation.com',
    screenshot: 'on',
    video: 'on',
  },
};
