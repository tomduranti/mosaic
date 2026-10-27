import { test, expect } from '@playwright/test';
import { navbar } from '../shared/shared.js';

test.describe('Bookmark page', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:5173/mosaic/bookmark');
    });

    test('should have URL', async ({ page }) => {
        await expect(page).toHaveURL('http://localhost:5173/mosaic/bookmark');
    });

    navbar();

    test('should see empty bookmark', async ({ page }) => {
        await page.evaluate(() => localStorage.clear());
        await page.reload();
        await expect(page.getByText('There are no bookmarked items')).toBeVisible();
    });

    test('should see full bookmark', async ({ page }) => {
        await page.goto('http://localhost:5173/mosaic/movie');
        const gridMovies = page.getByTestId('movies');
        const cardMovies = gridMovies.getByRole('listitem').first();
        await expect(cardMovies).toBeVisible();
        await cardMovies.getByRole('button', { name: 'Bookmark this item' }).click();

        await page.goto('http://localhost:5173/mosaic/tv');
        const gridTv = page.getByTestId('tv');
        const cardTv = gridTv.getByRole('listitem').first();
        await expect(cardTv).toBeVisible();
        await cardTv.getByRole('button', { name: 'Bookmark this item' }).click();

        await page.goto('http://localhost:5173/mosaic/bookmark');
        await expect(page.getByText('Bookmarked movies')).toBeVisible();
        await expect(page.getByText('Bookmarked TV series')).toBeVisible();
    });
});