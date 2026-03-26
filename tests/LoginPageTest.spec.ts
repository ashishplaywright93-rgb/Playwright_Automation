import { test, expect, Page } from '@playwright/test';

let url = "https://rahulshettyacademy.com/client/#/auth/login";
let username = "ashishplaywright93@gmail.com";
let password = "Ashish@844";
let incorrectPassword = "ab123";

// Direct test without POM

test.beforeEach(async ({ page }) => {
  await page.goto(url);
});

test("valid Login credentials test", async ({ page }) => {
  await page.fill('#userEmail', username);
  await page.fill('#userPassword', password);
  await page.click('#login');
  await expect(page.locator('.card-body')).toBeVisible();
});

test("invalid Login credentials test", async ({ page }) => {
  await page.fill('#userEmail', username);
  await page.fill('#userPassword', incorrectPassword);
  await page.click('#login');
  const errorMsg = await page.locator('.toast-message').textContent();
  expect(errorMsg).toContain('Incorrect email or password.');
});