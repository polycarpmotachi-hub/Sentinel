import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should show login page by default', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/.*\/login/);
    await expect(page.getByRole('heading', { name: 'Welcome to Sentinel' })).toBeVisible();
  });

  test('should show error on invalid login', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('input[type="email"]', 'wrong@email.com');
    await page.fill('input[type="password"]', 'badpassword');
    await page.getByTestId('login-button').click();

    await expect(page.getByText('Invalid email or password')).toBeVisible();
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('should login successfully and redirect to dashboard', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('input[type="email"]', 'admin@sentinel.com');
    await page.fill('input[type="password"]', 'password123');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL(/.*\/dashboard/);
    await expect(page.getByRole('heading', { name: 'Security Overview' })).toBeVisible();
    await expect(page.getByText('Welcome back, Sentinel Admin')).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.fill('input[type="email"]', 'admin@sentinel.com');
    await page.fill('input[type="password"]', 'password123');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/.*\/dashboard/);

    // Logout
    await page.getByTestId('logout-button').click();
    await expect(page).toHaveURL(/.*\/login/);
  });
});
