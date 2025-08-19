import { test, expect } from '@playwright/test';

test.describe('Authentication Security - Invalid Login Prevention', () => {
  test('should reject login attempt with incorrect email address', async ({ page }) => {
    // Step 1: Navigate to the application
    await page.goto('/');

    // Step 2: Verify we're on the login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    // Step 3: Attempt login with invalid email but valid password
    await page.fill('input[type="email"]', 'wrong@propertycurve.com');
    await page.fill('input[type="password"]', 'SecurePass123!');
    await page.click('button[type="submit"]');
    
    // Step 4: Verify authentication fails with appropriate error message
    await expect(page.locator('.login-error')).toBeVisible();
    await expect(page.locator('.login-error')).toHaveText('Invalid credentials');
    
    // Step 5: Verify we're still on login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    await expect(page.locator('.login-form')).toBeVisible();
    
    // Step 6: Verify we didn't get access to the main app
    await expect(page.locator('.property-list-page')).not.toBeVisible();
    await expect(page.locator('.user-name')).not.toBeVisible();
  });

  test('should reject login attempt with incorrect password', async ({ page }) => {
    // Step 1: Navigate to the application
    await page.goto('/');

    // Step 2: Verify we're on the login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    // Step 3: Attempt login with valid email but invalid password
    await page.fill('input[type="email"]', 'demo@propertycurve.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    await page.click('button[type="submit"]');
    
    // Step 4: Verify authentication fails with appropriate error message
    await expect(page.locator('.login-error')).toBeVisible();
    await expect(page.locator('.login-error')).toHaveText('Invalid credentials');
    
    // Step 5: Verify we're still on login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    await expect(page.locator('.login-form')).toBeVisible();
    
    // Step 6: Verify we didn't get access to the main app
    await expect(page.locator('.property-list-page')).not.toBeVisible();
    await expect(page.locator('.user-name')).not.toBeVisible();
  });

  test('should reject login attempt with both incorrect email and password', async ({ page }) => {
    // Step 1: Navigate to the application
    await page.goto('/');

    // Step 2: Verify we're on the login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    // Step 3: Try to login with both wrong email and wrong password
    await page.fill('input[type="email"]', 'wrong@email.com');
    await page.fill('input[type="password"]', 'wrongpassword123');
    await page.click('button[type="submit"]');
    
    // Step 4: Verify login failed - should show error message
    await expect(page.locator('.login-error')).toBeVisible();
    await expect(page.locator('.login-error')).toHaveText('Invalid credentials');
    
    // Step 5: Verify we're still on login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    await expect(page.locator('.login-form')).toBeVisible();
    
    // Step 6: Verify we didn't get access to the main app
    await expect(page.locator('.property-list-page')).not.toBeVisible();
    await expect(page.locator('.user-name')).not.toBeVisible();
  });

  test('should prevent login submission when credentials are empty', async ({ page }) => {
    // Step 1: Navigate to the application
    await page.goto('/');

    // Step 2: Verify we're on the login page
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    // Step 3: Try to submit form without filling any fields
    await page.click('button[type="submit"]');
    
    // Step 4: Verify HTML5 validation prevents submission
    const emailInput = page.locator('input[type="email"]');
    const passwordInput = page.locator('input[type="password"]');
    
    // Verify required attributes exist
    await expect(emailInput).toHaveAttribute('required');
    await expect(passwordInput).toHaveAttribute('required');
    
    // Step 5: Verify we're still on login page (form didn't submit)
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    await expect(page.locator('.login-form')).toBeVisible();
    
    // Step 6: Verify we didn't get access to the main app
    await expect(page.locator('.property-list-page')).not.toBeVisible();
  });
});
