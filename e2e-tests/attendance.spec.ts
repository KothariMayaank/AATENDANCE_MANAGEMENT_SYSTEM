import { test, expect } from '@playwright/test';

test.describe('Attendance Management System E2E Tests', () => {

  test('should load the dashboard and display correct title', async ({ page }) => {
    await page.goto('/');
    
    // Check if the title is right
    await expect(page).toHaveTitle(/Attendance Management System/); // Adjust based on your index.html title
    
    // Check for Dashboard header
    const heading = page.locator('h1', { hasText: 'Dashboard' });
    await expect(heading).toBeVisible();
  });

  test('should navigate to Settings, seed data, and then display it on Dashboard', async ({ page }) => {
    await page.goto('/settings');
    
    // Seed data
    const seedButton = page.locator('button', { hasText: 'Seed Data' });
    
    // Listen for the prompt/alert
    page.on('dialog', dialog => dialog.accept());
    
    await seedButton.click();
    
    // Wait for the seeding to finish (button will be enabled again and say Seed Data, and we wait for some network activity or just a short timeout)
    await page.waitForSelector('button:has-text("Seed Data"):not([disabled])');
    
    // Go to Dashboard
    await page.goto('/');
    
    // Verify some classes/students are showing
    // If stats are working, total students should be 20 and total classes should be 2
    await expect(page.locator('text=Total Students').locator('xpath=following-sibling::*').first()).toHaveText('20');
    await expect(page.locator('text=Total Classes').locator('xpath=following-sibling::*').first()).toHaveText('2');
  });
  
  test('should allow marking attendance in ClassDetails', async ({ page }) => {
    // Assuming data is seeded
    await page.goto('/classes/c-1');
    
    // Check the class name
    await expect(page.locator('h2', { hasText: 'Advanced Mathematics' })).toBeVisible();

    // Select a student and mark attendance (first one)
    const presentButton = page.locator('button', { hasText: 'Present' }).first();
    await presentButton.click();

    // Optionally check if the status is highlighted or API responded
  });

});
