const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  try {
    console.log('Starting user test...');
    
    // Navigate to login page
    await page.goto('https://example.com/login');
    console.log('✓ Navigated to login page');e
    
    // Test user login
    await page.fill('input[name="email"]', 'testuser@example.com');
    console.log('✓ Entered email: testuser@example.com');
    
    await page.fill('input[name="password"]', 'password123');
    console.log('✓ Entered password');
    
    // Click login button
    await page.click('button[type="submit"]');
    console.log('✓ Clicked login button');
    
    // Wait for navigation
    await page.waitForNavigation();
    console.log('✓ Login successful, page loaded');
    
    // Get user info
    const userName = await page.textContent('[data-testid="user-name"]');
    console.log('✓ Logged in as:', userName);
    
    // Take screenshot
    await page.screenshot({ path: 'user-login.png' });
    console.log('✓ Screenshot saved: user-login.png');
    
  } catch (error) {
    console.error('✗ Test failed:', error.message);
  } finally {
    await browser.close();
    console.log('Browser closed');
  }
})();
