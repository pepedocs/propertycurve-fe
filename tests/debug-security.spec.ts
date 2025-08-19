import { test, expect } from '@playwright/test';

test.describe('Debug Security Issues', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the login page
    await page.goto('http://localhost:3002');
    
    // Wait for login form to load
    await expect(page.locator('.login-form')).toBeVisible();
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
  });

  test('Debug: Check what happens with SQL injection attempt', async ({ page }) => {
    console.log('=== Starting SQL injection debug test ===');
    
    // Listen for console errors and network requests
    const consoleMessages: string[] = [];
    const networkRequests: string[] = [];
    
    page.on('console', msg => {
      consoleMessages.push(`Console ${msg.type()}: ${msg.text()}`);
      console.log(`Frontend Console ${msg.type()}: ${msg.text()}`);
    });
    
    page.on('request', request => {
      networkRequests.push(`Request: ${request.method()} ${request.url()}`);
      console.log(`Network Request: ${request.method()} ${request.url()}`);
    });
    
    page.on('response', response => {
      console.log(`Network Response: ${response.status()} ${response.url()}`);
      if (response.url().includes('/login')) {
        response.text().then(body => {
          console.log(`Login Response Body: ${body}`);
        }).catch(err => {
          console.log(`Error reading response body: ${err}`);
        });
      }
    });

    // Fill in malicious SQL injection payload
    const sqlPayload = "test@test.com'; DROP TABLE users; --";
    
    // Check input field validation state before and after
    const emailInput = page.locator('input[type="email"]');
    await emailInput.fill(sqlPayload);
    
    const isValid = await emailInput.evaluate((el: HTMLInputElement) => el.validity.valid);
    const validationMessage = await emailInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    console.log(`Email input valid: ${isValid}, validation message: "${validationMessage}"`);
    console.log(`Email input value: "${await emailInput.inputValue()}"`);
    
    await page.fill('input[type="password"]', 'password');
    
    console.log(`Submitted email: ${sqlPayload}`);
    
    // Submit the form and track the submission
    console.log('About to click submit button...');
    
    // Check if submit button is enabled before clicking
    const submitButton = page.locator('button[type="submit"]');
    const isEnabled = await submitButton.isEnabled();
    console.log(`Submit button enabled: ${isEnabled}`);
    
    await submitButton.click();
    console.log('Clicked submit button');
    
    // Wait a bit to see what happens
    await page.waitForTimeout(5000);
    
    // Check for any error messages
    const errorVisible = await page.locator('.login-error').isVisible();
    console.log(`Error message visible: ${errorVisible}`);
    
    if (errorVisible) {
      const errorText = await page.locator('.login-error').textContent();
      console.log(`Error text: ${errorText}`);
    }
    
    // Check page state
    const currentTitle = await page.locator('h2').textContent();
    console.log(`Current page title: ${currentTitle}`);
    
    // Log all console messages and network requests
    console.log('=== Console Messages ===');
    consoleMessages.forEach(msg => console.log(msg));
    
    console.log('=== Network Requests ===');
    networkRequests.forEach(req => console.log(req));
    
    console.log('=== Test Complete ===');
  });

  test('Debug: Check normal invalid login for comparison', async ({ page }) => {
    console.log('=== Starting normal invalid login debug test ===');
    
    // Fill in normal invalid credentials
    await page.fill('input[type="email"]', 'wrong@example.com');
    await page.fill('input[type="password"]', 'wrongpassword');
    
    // Submit the form
    await page.click('button[type="submit"]');
    
    // Wait and check result
    await page.waitForTimeout(3000);
    
    const errorVisible = await page.locator('.login-error').isVisible();
    console.log(`Normal invalid login - Error visible: ${errorVisible}`);
    
    if (errorVisible) {
      const errorText = await page.locator('.login-error').textContent();
      console.log(`Normal invalid login - Error text: ${errorText}`);
    }
  });
});
