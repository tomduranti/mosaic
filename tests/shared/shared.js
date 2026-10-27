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

export async function mockApi(page) {
    await page.route('**/api.themoviedb.org/3/**', route =>
        route.fulfill({
            json: {
                results: [
                    { "adult": false, "backdrop_path": "/4tjxYg2AbOzzG9G1YuiT2NzYhlH.jpg", "belongs_to_collection": { "id": 531241, "name": "Spider-Man (MCU) Collection", "poster_path": "/yeba3Y820OjApZO9aJevDsNeMEd.jpg", "backdrop_path": "/AvnqpRwlEaYNVL6wzC4RN94EdSd.jpg" }, "budget": 225000000, "genres": [{ "id": 878, "name": "Science Fiction" }, { "id": 28, "name": "Action" }, { "id": 12, "name": "Adventure" }], "homepage": "https://spidermanbrandnewday.movie", "id": 969681, "imdb_id": "tt22084616", "origin_country": ["US"], "original_language": "en", "original_title": "Spider-Man: Brand New Day", "overview": "Fighting crime full-time as Spider-Man in a world that doesn't remember him—and the pressure of seeing his old friends move on without him—sparks a change in Peter Parker he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves - a powerful villain no one can even see.", "popularity": 556.9527, "poster_path": "/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg", "production_companies": [{ "id": 420, "logo_path": "/hUzeosd33nzE5MCNsZxCGEKTXaQ.png", "name": "Marvel Studios", "origin_country": "US" }, { "id": 5, "logo_path": "/71BqEFAF4V3qjjMPCpLuyJFB9A.png", "name": "Columbia Pictures", "origin_country": "US" }, { "id": 84041, "logo_path": "/nw4kyc29QRpNtFbdsBHkRSFavvt.png", "name": "Pascal Pictures", "origin_country": "US" }, { "id": 22213, "logo_path": "/qx9K6bFWJupwde0xQDwOvXkOaL8.png", "name": "TSG Entertainment", "origin_country": "US" }], "production_countries": [{ "iso_3166_1": "US", "name": "United States of America" }], "release_date": "2026-07-29", "revenue": 2517281128, "runtime": 145, "softcore": false, "spoken_languages": [{ "english_name": "English", "iso_639_1": "en", "name": "English" }], "status": "Released", "tagline": "A brand new day starts now.", "title": "Spider-Man: Brand New Day", "video": false, "vote_average": 8.471, "vote_count": 6218 },
                ],
            },
        })
    );
}