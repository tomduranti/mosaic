import { test, expect } from '@playwright/test';

export function navbar() {
    test('should see navbar', async ({ page }) => {
        await expect(page.getByRole('link', { name: 'logo' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'go to home page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'go to movie page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'go to tv page' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'go to bookmark page' })).toBeVisible();
    });
}

export function searchbar() {
    test('should see search bar', async ({ page }) => {
        await page.getByRole('button', { name: 'Search' }).click();
        await expect(page.getByRole('search', { name: 'search a movie or a tv show' })).toBeVisible();
    });
}

export function getGridAndCard(gridId) {
    test('should see grid and at least one card', async ({ page }) => {
        const grid = page.getByTestId(gridId);
        const card = grid.getByRole('listitem').first();

        await expect(grid).toBeVisible();
        //checks whether at least one cars has all data
        await expect(card.getByTestId('card title')).not.toBeEmpty();
        await expect(card.getByTestId('card link')).toHaveAttribute('href');
        await expect(card.getByTestId('card link')).toHaveCSS('background-image', /url\(.*\)/);
        await expect(card.getByRole('button', { name: 'Bookmark this item' })).toBeVisible();
    });
}