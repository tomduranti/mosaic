import { test, expect } from '@playwright/test';

test.describe('Details', () => {

    test('should access details page of a movie', async ({ page }) => {
        await page.goto('http://localhost:5173/mosaic/movie');

        const card = page.getByTestId('movies').getByRole('listitem').first();
        await card.click();
        //trailer
        await expect(page.getByTestId('iframe')).toBeVisible();
        //title
        await expect(page.getByRole('heading', { level: 2 })).not.toBeEmpty();
        await expect(page.getByRole('button', { name: 'Bookmark this item' })).toBeVisible();
        //paragraph
        await expect(page.getByTestId('details paragraph')).toBeVisible();
    });
});