import { test, expect } from '@playwright/test';
import { navbar, mockObjFromApi } from '../shared/shared.js';

test.describe('Bookmark page', () => {
  test.describe('full bookmark', () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript(
        items => {
          localStorage.setItem('storedId', JSON.stringify(items));
        },
        [
          { id: 969681, type: 'movie' },
          { id: 83631, type: 'tv' },
        ],
      );
      await page.goto('/mosaic/bookmark');
    });

    test('should have URL', async ({ page }) => {
      await expect(page).toHaveURL(/\/mosaic\/bookmark$/);
    });
    navbar();

    test('should see full bookmark', async ({ page }) => {
      await page.route('**/api.themoviedb.org/3/movie/969681*', route =>
        route.fulfill({ json: mockObjFromApi[0] }),
      );

      await page.route('**/api.themoviedb.org/3/tv/83631*', route =>
        route.fulfill({ json: mockObjFromApi[1] }),
      );
      await expect(page.getByText('Bookmarked movies')).toBeVisible();
      await expect(page.getByText('Bookmarked TV series')).toBeVisible();
    });
  });

  test.describe('empty bookmark', () => {
    test('should see empty bookmark', async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('storedId', '[]'));
      await page.goto('/mosaic/bookmark');
      await expect(
        page.getByText('There are no bookmarked items'),
      ).toBeVisible();
    });
  });
});
