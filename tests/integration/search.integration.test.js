import { test, expect } from '@playwright/test';

test.describe('Search results', () => {

    test('should complete a movie search', async ({ page }) => {
        await page.goto('http://localhost:5173/mosaic/movie');

        const searchBar = page.getByRole('textbox', { name: 'input your search for a movie' });
        await searchBar.pressSequentially('Harry Potter');
        await searchBar.press('Enter');

        await expect(page.getByText(/Found \d+ results? for 'Harry Potter'/)).toBeVisible();
    });
})