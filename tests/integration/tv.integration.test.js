import { test, expect } from '@playwright/test';
import { navbar, searchbar, getGridAndCard, mockApi } from '../shared/shared.js';

test.describe('Tv page', () => {

    test.beforeEach(async ({ page }) => {
        await mockApi(page);
        await page.goto('http://localhost:5173/mosaic/tv');
    });

    test('should have URL', async ({ page }) => {
        await expect(page).toHaveURL('http://localhost:5173/mosaic/tv');
    });

    navbar();
    searchbar();
    getGridAndCard('tv');
});