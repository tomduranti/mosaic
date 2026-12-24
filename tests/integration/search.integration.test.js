import { test, expect } from '@playwright/test';
import { mockApi, mockMovie } from '../shared/shared.js';

test.describe('Search results', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page, [mockMovie]);
    await page.goto('http://localhost:5173/mosaic/movie');
  });

  test('should complete a movie search', async ({ page }) => {
    const searchBar = page.getByRole('textbox', {
      name: 'input your search for a movie',
    });
    await searchBar.pressSequentially('Harry Potter');
    await searchBar.press('Enter');

    await expect(
      page.getByText(/Found \d+ results? for 'Harry Potter'/),
    ).toBeVisible();
  });
});
