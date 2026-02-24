// login.spec.js
// Playwright test cases for practice-test-login page

const { test, expect } = require('@playwright/test');

test.describe('Practice Test Login', () => {
  test('Valid login', async ({ page }) => {
    await page.goto('/practice-test-login/');
    await page.fill('#username', 'student');
    await page.fill('#password', 'Password123');
    await page.click('#submit');
    await expect(page).toHaveURL(/.*logged-in-successfully/);
    await expect(page.locator('h1')).toHaveText('Logged In Successfully');
    await expect(page.locator('text=Log out')).toBeVisible();
  });

  test('Invalid username', async ({ page }) => {
    await page.goto('/practice-test-login/');
    await page.fill('#username', 'invalidUser');
    await page.fill('#password', 'Password123');
    await page.click('#submit');
    await expect(page.locator('#error')).toHaveText('Your username is invalid!');
  });

  test('Invalid password', async ({ page }) => {
    await page.goto('/practice-test-login/');
    await page.fill('#username', 'student');
    await page.fill('#password', 'invalidPass');
    await page.click('#submit');
    await expect(page.locator('#error')).toHaveText('Your password is invalid!');
  });

  test('Empty fields', async ({ page }) => {
    await page.goto('/practice-test-login/');
    await page.click('#submit');
    await expect(page.locator('#error')).toBeVisible();
  });
});
