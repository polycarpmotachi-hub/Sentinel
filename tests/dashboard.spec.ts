import { test, expect } from '@playwright/test';

test.describe('Dashboard UI', () => {
  test.beforeEach(async ({ page }) => {
    // Authenticate before dashboard tests
    await page.goto('/login');
    await page.fill('input[type="email"]', 'admin@sentinel.com');
    await page.fill('input[type="password"]', 'password123');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/.*\/dashboard/);
  });

  test('should render statistics cards correctly', async ({ page }) => {
    await expect(page.getByText('Active Threats')).toBeVisible();
    await expect(page.getByText('System Health')).toBeVisible();
    await expect(page.getByText('Monitored Nodes')).toBeVisible();
    await expect(page.getByText('Active Users')).toBeVisible();
  });

  test('should display dynamic security events in the table', async ({ page }) => {
    await expect(page.getByText('Live Security Events')).toBeVisible();
    
    // Check that table rows are generated (at least 5 initial events)
    const rows = page.locator('tbody[data-testid="events-table-body"] tr');
    await expect(rows).toHaveCount(5);

    // Wait for the dynamic update (new item added every 4s, check > 5 items)
    await page.waitForTimeout(4500);
    const newRows = page.locator('tbody[data-testid="events-table-body"] tr');
    // The implementation keeps up to 8 items
    const count = await newRows.count();
    expect(count).toBeGreaterThan(5);
  });
});
