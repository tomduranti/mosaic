import { test, expect } from '@playwright/test';
import { navbar, searchbar, getGridAndCard, mockApi } from '../shared/shared.js';

test.describe('Home page', () => {

    test.beforeEach(async ({ page }) => {
        await mockApi(page);
        await page.goto('/');
    });

    test('should have URL', async ({ page }) => {
        await expect(page).toHaveURL('http://localhost:5173/mosaic/home');
    });

    navbar();
    searchbar();
    getGridAndCard('trending items');

    test('should see carousel', async ({ page }) => {
        await expect(page.getByTestId('carousel')).toBeVisible();
    });
});