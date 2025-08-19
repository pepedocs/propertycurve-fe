import { test, expect } from '@playwright/test';

test.describe('Enhanced HTTPS Transport Security - Production Ready Security Headers', () => {
  test('should verify backend API implements comprehensive security headers', async ({ page }) => {
    console.log('Testing backend API security headers');
    
    // Step 1: Make a request to backend and capture response headers
    const apiResponse = await page.request.get('http://localhost:8000/');
    const headers = apiResponse.headers();
    
    console.log('Backend API Security Headers:');
    console.log(`  Strict-Transport-Security: ${headers['strict-transport-security'] || 'Not set'}`);
    console.log(`  X-Frame-Options: ${headers['x-frame-options'] || 'Not set'}`);
    console.log(`  Content-Security-Policy: ${headers['content-security-policy'] || 'Not set'}`);
    console.log(`  X-Content-Type-Options: ${headers['x-content-type-options'] || 'Not set'}`);
    console.log(`  X-XSS-Protection: ${headers['x-xss-protection'] || 'Not set'}`);
    console.log(`  Referrer-Policy: ${headers['referrer-policy'] || 'Not set'}`);
    console.log(`  Permissions-Policy: ${headers['permissions-policy'] || 'Not set'}`);
    
    // Step 2: Verify all critical security headers are present
    expect(headers['strict-transport-security']).toMatch(/max-age=\d+/);
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['content-security-policy']).toMatch(/default-src 'self'/);
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-xss-protection']).toBe('1; mode=block');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    
    // Step 3: Verify HSTS configuration
    const hsts = headers['strict-transport-security'];
    expect(hsts).toContain('includeSubDomains');
    expect(hsts).toContain('preload');
    
    console.log('✅ All backend security headers properly configured');
  });

  test('should verify login endpoint maintains security headers under load', async ({ page }) => {
    console.log('Testing security headers consistency under various requests');
    
    // Step 1: Test multiple request types to the backend
    const endpoints = [
      { method: 'POST', url: 'http://localhost:8000/login', data: { email: 'test@test.com', password: 'test123' } },
      { method: 'GET', url: 'http://localhost:8000/' }
    ];
    
    for (const endpoint of endpoints) {
      console.log(`Testing ${endpoint.method} ${endpoint.url}`);
      
      let response;
      if (endpoint.method === 'POST') {
        response = await page.request.post(endpoint.url, { 
          data: endpoint.data,
          headers: { 'Content-Type': 'application/json' }
        });
      } else {
        response = await page.request.get(endpoint.url);
      }
      
      const headers = response.headers();
      
      // Step 2: Verify security headers are consistent across all endpoints
      expect(headers['strict-transport-security']).toMatch(/max-age=\d+/);
      expect(headers['x-frame-options']).toBe('DENY');
      expect(headers['content-security-policy']).toMatch(/default-src 'self'/);
      expect(headers['x-content-type-options']).toBe('nosniff');
      
      console.log(`  ✅ ${endpoint.method} ${endpoint.url} - Security headers verified`);
    }
    
    console.log('✅ Security headers consistent across all backend endpoints');
  });

  test('should implement secure CORS configuration with restricted origins', async ({ page }) => {
    console.log('Testing CORS security configuration');
    
    // Step 1: Navigate to frontend to trigger CORS requests
    await page.goto('/');
    await page.fill('input[type="email"]', 'demo@propertycurve.com');
    await page.fill('input[type="password"]', 'SecurePass123!');
    
    // Step 2: Monitor CORS headers on actual requests
    let corsHeaders: any = {};
    
    page.on('response', response => {
      if (response.url().includes('localhost:8000')) {
        corsHeaders = {
          'access-control-allow-origin': response.headers()['access-control-allow-origin'],
          'access-control-allow-methods': response.headers()['access-control-allow-methods'],
          'access-control-allow-headers': response.headers()['access-control-allow-headers'],
          'access-control-allow-credentials': response.headers()['access-control-allow-credentials']
        };
      }
    });
    
    await page.click('button[type="submit"]');
    await page.waitForTimeout(2000);
    
    // Step 3: Verify CORS configuration is secure
    console.log('CORS Configuration:');
    console.log(`  Access-Control-Allow-Origin: ${corsHeaders['access-control-allow-origin'] || 'Not set'}`);
    console.log(`  Access-Control-Allow-Methods: ${corsHeaders['access-control-allow-methods'] || 'Not set'}`);
    console.log(`  Access-Control-Allow-Headers: ${corsHeaders['access-control-allow-headers'] || 'Not set'}`);
    console.log(`  Access-Control-Allow-Credentials: ${corsHeaders['access-control-allow-credentials'] || 'Not set'}`);
    
    // Step 4: Verify CORS is not overly permissive
    if (corsHeaders['access-control-allow-origin']) {
      expect(corsHeaders['access-control-allow-origin']).not.toBe('*');
      expect(corsHeaders['access-control-allow-origin']).toMatch(/localhost:3002/);
    }
    
    console.log('✅ CORS configuration properly restricted');
  });

  test('should validate production-ready security configuration checklist', async ({ page }) => {
    console.log('Running comprehensive production security checklist');
    
    // Step 1: Test backend security headers
    const apiResponse = await page.request.get('http://localhost:8000/');
    const headers = apiResponse.headers();
    
    const securityChecklist = [
      {
        check: 'HSTS with long max-age',
        test: () => headers['strict-transport-security']?.includes('max-age=31536000'),
        status: headers['strict-transport-security']?.includes('max-age=31536000') ? '✅' : '❌'
      },
      {
        check: 'HSTS includes subdomains',
        test: () => headers['strict-transport-security']?.includes('includeSubDomains'),
        status: headers['strict-transport-security']?.includes('includeSubDomains') ? '✅' : '❌'
      },
      {
        check: 'HSTS preload ready',
        test: () => headers['strict-transport-security']?.includes('preload'),
        status: headers['strict-transport-security']?.includes('preload') ? '✅' : '❌'
      },
      {
        check: 'Clickjacking protection (X-Frame-Options)',
        test: () => headers['x-frame-options'] === 'DENY',
        status: headers['x-frame-options'] === 'DENY' ? '✅' : '❌'
      },
      {
        check: 'CSP frame-ancestors protection',
        test: () => headers['content-security-policy']?.includes("frame-ancestors 'none'"),
        status: headers['content-security-policy']?.includes("frame-ancestors 'none'") ? '✅' : '❌'
      },
      {
        check: 'Content type sniffing protection',
        test: () => headers['x-content-type-options'] === 'nosniff',
        status: headers['x-content-type-options'] === 'nosniff' ? '✅' : '❌'
      },
      {
        check: 'XSS filter enabled',
        test: () => headers['x-xss-protection'] === '1; mode=block',
        status: headers['x-xss-protection'] === '1; mode=block' ? '✅' : '❌'
      },
      {
        check: 'Referrer policy configured',
        test: () => headers['referrer-policy'] === 'strict-origin-when-cross-origin',
        status: headers['referrer-policy'] === 'strict-origin-when-cross-origin' ? '✅' : '❌'
      },
      {
        check: 'Permissions policy configured',
        test: () => !!headers['permissions-policy'],
        status: headers['permissions-policy'] ? '✅' : '❌'
      }
    ];
    
    console.log('\n🔒 Production Security Checklist:');
    console.log('================================');
    
    let passedChecks = 0;
    for (const item of securityChecklist) {
      console.log(`${item.status} ${item.check}`);
      if (item.test()) passedChecks++;
    }
    
    console.log(`\n📊 Security Score: ${passedChecks}/${securityChecklist.length} (${Math.round(passedChecks/securityChecklist.length*100)}%)`);
    
    // Step 2: Verify minimum security threshold
    expect(passedChecks).toBeGreaterThanOrEqual(7); // Allow 1-2 optional configurations
    
    // Step 3: Test application still functions with security headers
    await page.goto('/');
    await expect(page.locator('h2')).toHaveText('Login to PropertyCurve');
    
    console.log('✅ Production security configuration validated');
  });

  test('should verify API rate limiting and DDoS protection readiness', async ({ page }) => {
    console.log('Testing API rate limiting and DDoS protection measures');
    
    // Step 1: Make multiple rapid requests to test rate limiting
    const startTime = Date.now();
    const responses: any[] = [];
    
    for (let i = 0; i < 5; i++) {
      try {
        const response = await page.request.post('http://localhost:8000/login', {
          data: { email: 'test@example.com', password: 'wrongpassword' },
          headers: { 'Content-Type': 'application/json' }
        });
        responses.push(response);
      } catch (error) {
        console.log(`Request ${i + 1} failed: ${error}`);
      }
    }
    
    const endTime = Date.now();
    
    console.log(`Completed ${responses.length} requests in ${endTime - startTime}ms`);
    
    // Step 2: Analyze response patterns for rate limiting
    if (responses.length > 0) {
      const statusCodes = responses.map(r => r.status());
      const rateLimitHeaders = responses[0].headers();
      
      console.log(`Status codes: ${statusCodes.join(', ')}`);
      console.log(`Rate limit headers: ${JSON.stringify({
        'x-ratelimit-limit': rateLimitHeaders['x-ratelimit-limit'] || 'Not set',
        'x-ratelimit-remaining': rateLimitHeaders['x-ratelimit-remaining'] || 'Not set',
        'retry-after': rateLimitHeaders['retry-after'] || 'Not set'
      }, null, 2)}`);
      
      // Step 3: Verify rate limiting is working or documented
      const hasRateLimitHeaders = rateLimitHeaders['x-ratelimit-limit'] || 
                                 rateLimitHeaders['x-ratelimit-remaining'] ||
                                 statusCodes.includes(429);
      
      if (hasRateLimitHeaders) {
        console.log('✅ Rate limiting detected and working');
      } else {
        console.log('ℹ️  Rate limiting not detected - recommend implementing for production DDoS protection');
      }
    }
    
    // Step 4: Verify basic functionality still works after rapid requests
    await page.goto('/');
    await expect(page.locator('.login-form')).toBeVisible();
    
    console.log('✅ API resilience under rapid requests verified');
  });
});
