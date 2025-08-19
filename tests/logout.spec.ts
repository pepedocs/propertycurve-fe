import { test, expect } from '@playwright/test';

test.describe('User Logout Functionality', () => {
  test('should successfully logout when user is authenticated and return to login page', async ({ page }) => {
    // Step 1: Navigate to the application
    await page.goto('/');

    // Step 2: Verify we're on the login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    // Step 3: Login with valid credentials using industry-standard secure password
    await page.fill('input[type="email"]', 'demo@propertycurve.com');
    await page.fill('input[type="password"]', 'SecurePass123!');
    await page.click('button[type="submit"]');
    
    // Step 4: Verify successful login - we should see user info
    await expect(page.locator('.user-name')).toHaveText('Demo User');
    await expect(page.locator('.user-email')).toHaveText('demo@propertycurve.com');
    await expect(page.locator('.property-list-page')).toBeVisible();
    
    // Step 5: Verify logout button is visible
    await expect(page.locator('.logout-btn')).toBeVisible();
    await expect(page.locator('.logout-btn')).toContainText('Logout');
    
    // Step 6: Click the logout button
    await page.click('.logout-btn');
    
    // Step 7: Verify we're logged out and back to login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    await expect(page.locator('.login-form')).toBeVisible();
    
    // Step 8: Verify user info is no longer visible
    await expect(page.locator('.user-name')).not.toBeVisible();
    await expect(page.locator('.property-list-page')).not.toBeVisible();
  });
});
