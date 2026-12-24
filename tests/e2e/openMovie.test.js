import { test, expect } from '@playwright/test';
import { mockApi, mockMovie, mockTvShow } from '../shared/shared';

async function pressBookmarkButton(page) {
  const bookmark = page.getByRole('button', { name: 'Bookmark this item' });
  await expect(bookmark).toBeVisible();
  await bookmark.click();
  await expect(
    page.getByRole('button', { name: 'Remove bookmark from this item' }),
  ).toHaveAttribute('aria-pressed', 'true');
}

// User story: open the app, land on /home page, select a movie and see its details then come back to /home
test('should open a movie in Home page and come back', async ({ page }) => {
  await mockApi(page, [mockMovie, mockTvShow]);

  await page.goto('/');

  const grid = page.getByTestId('trending items');
  await expect(grid).toBeVisible();
  const card = grid.getByTestId('card link').first();
  await expect(card).toBeVisible();

  const href = await card.getAttribute('href');
  await card.click();
  await expect(page).toHaveURL(href);

  const iframe = page.getByTestId('iframe');
  await expect(iframe).toBeVisible();

  const goToHomePageIcon = page.getByRole('link', { name: 'go to home page' });
  await goToHomePageIcon.click();

  await expect(page).toHaveURL('http://localhost:5173/mosaic/home');
  await expect(grid).toBeVisible();
  await expect(card).toBeVisible();
});

// TODO User story: bookmark a movie and a tv show, and retrieve them in the bookmark section
test('should visit pages and bookmark items', async ({ page }) => {
  await mockApi(page, [mockMovie]);
  await page.goto('http://localhost:5173/mosaic/movie');
  await expect(
    page.getByRole('region', { name: 'Movies section' }),
  ).toBeVisible();
  await pressBookmarkButton(page);

  await mockApi(page, [mockTvShow]);
  await page.goto('http://localhost:5173/mosaic/tv');
  await expect(
    page.getByRole('region', { name: 'TV Series section' }),
  ).toBeVisible();
  await pressBookmarkButton(page);

  await page.route('**/api.themoviedb.org/3/movie/969681*', route =>
    route.fulfill({ json: mockMovie }),
  );
  await page.route('**/api.themoviedb.org/3/tv/83631*', route =>
    route.fulfill({ json: mockTvShow }),
  );
  await page.goto('http://localhost:5173/mosaic/bookmark');
  await expect(page.getByText('Bookmarked movies')).toBeVisible();
  await expect(page.getByText('Bookmarked TV series')).toBeVisible();
});
