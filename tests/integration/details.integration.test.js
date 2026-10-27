import { test, expect } from '@playwright/test';

test.describe('Details', () => {

    test.beforeEach(async ({ page }) => {
        await page.route('**/api.themoviedb.org/3/**', route =>
            route.fulfill({
                json: {
                    media_type: 'movie',
                    title: 'Test movie',
                    poster_path: '/mock.jpg',
                    backdrop_path: '/mock.jpg',
                    release_date: '2026-01-01',
                    runtime: 145,
                    overview: 'This is a test for a mock paragraph'
                }
            })
        );

        await page.goto('http://localhost:5173/mosaic/movie/969681');
    });

    test('should access details page of a movie', async ({ page }) => {
        //trailer
        await expect(page.getByTestId('iframe')).toBeVisible();
        //title
        await expect(page.getByRole('heading', { level: 2 })).not.toBeEmpty();
        await expect(page.getByRole('button', { name: 'Bookmark this item' })).toBeVisible();
        //paragraph
        await expect(page.getByTestId('details paragraph')).toBeVisible();
    });
});