import { test, expect } from '@playwright/test';

test.describe('Password Security Standards - Industry Standard Requirements Enforcement', () => {
  test('should enforce minimum 8 character password length requirement for user account security', async ({ page }) => {
    // Step 1: Navigate to the application registration page (simulated via direct API call)
    await page.goto('/');
    
    // Step 2: Test registration with password shorter than 8 characters
    const response = await page.evaluate(async () => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newuser@example.com', password: 'Short1!' })
      });
      const data = await res.json();
      return { status: res.status, data };
    });
    
    // Step 3: Verify password validation prevents registration with short password
    expect(response.status).toBe(400);
    expect(response.data.detail).toBe('Password must be at least 8 characters');
  });

  test('should require password to contain at least one uppercase letter for enhanced security', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Step 2: Test registration with password missing uppercase letter
    const response = await page.evaluate(async () => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newuser2@example.com', password: 'lowercase123!' })
      });
      const data = await res.json();
      return { status: res.status, data };
    });
    
    // Step 3: Verify password validation enforces uppercase letter requirement
    expect(response.status).toBe(400);
    expect(response.data.detail).toBe('Password must contain at least one uppercase letter');
  });

  test('should require password to contain at least one lowercase letter for security compliance', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Step 2: Test registration with password missing lowercase letter
    const response = await page.evaluate(async () => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newuser3@example.com', password: 'UPPERCASE123!' })
      });
      const data = await res.json();
      return { status: res.status, data };
    });
    
    // Step 3: Verify password validation enforces lowercase letter requirement
    expect(response.status).toBe(400);
    expect(response.data.detail).toBe('Password must contain at least one lowercase letter');
  });

  test('should require password to contain at least one numeric digit for strengthened authentication', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Step 2: Test registration with password missing numeric digit
    const response = await page.evaluate(async () => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newuser4@example.com', password: 'PasswordOnly!' })
      });
      const data = await res.json();
      return { status: res.status, data };
    });
    
    // Step 3: Verify password validation enforces numeric digit requirement
    expect(response.status).toBe(400);
    expect(response.data.detail).toBe('Password must contain at least one number');
  });

  test('should require password to contain at least one special character for maximum security protection', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Step 2: Test registration with password missing special character
    const response = await page.evaluate(async () => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newuser5@example.com', password: 'Password123' })
      });
      const data = await res.json();
      return { status: res.status, data };
    });
    
    // Step 3: Verify password validation enforces special character requirement
    expect(response.status).toBe(400);
    expect(response.data.detail).toBe('Password must contain at least one special character');
  });

  test('should reject commonly used weak passwords to prevent security vulnerabilities', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Common weak passwords to test (all meet basic requirements but are common)
    const weakPasswords = ['Password123!', 'Admin123!', 'Welcome123!', 'Qwerty123!'];
    
    // Step 2: Test each common weak password is rejected
    for (let i = 0; i < weakPasswords.length; i++) {
      const response = await page.evaluate(async (data) => {
        const res = await fetch('http://localhost:8000/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: `weakuser${data.index}@example.com`, password: data.password })
        });
        const responseData = await res.json();
        return { status: res.status, data: responseData };
      }, { password: weakPasswords[i], index: i });
      
      // Step 3: Verify weak password is rejected with appropriate error
      expect(response.status).toBe(400);
      expect(response.data.detail).toBe('Password is too common and not secure');
    }
  });

  test('should accept strong password that meets all industry standard security requirements', async ({ page }) => {
    // Step 1: Navigate to application  
    await page.goto('/');
    
    // Step 2: Test registration with strong password that meets all requirements
    // Use timestamp to ensure unique email for each test run
    const timestamp = Date.now();
    const response = await page.evaluate(async (time) => {
      const res = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: `stronguser${time}@example.com`, password: 'MyStr0ng!P@ssw0rd' })
      });
      const data = await res.json();
      return { status: res.status, data };
    }, timestamp);
    
    // Step 3: Verify strong password is accepted and registration succeeds
    expect(response.status).toBe(200);
    expect(response.data.name).toBe('New User');
    expect(response.data.email).toBe(`stronguser${timestamp}@example.com`);
  });
});
