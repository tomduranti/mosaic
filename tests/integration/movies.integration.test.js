import { test, expect } from '@playwright/test';
import {
  navbar,
  searchbar,
  getGridAndCard,
  mockApi,
  mockMovie,
} from '../shared/shared.js';

test.describe('Movie page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page, [mockMovie]);
    await page.goto('http://localhost:5173/mosaic/movie');
  });

  test('should have URL', async ({ page }) => {
    await expect(page).toHaveURL('http://localhost:5173/mosaic/movie');
  });

  navbar();
  searchbar();
  getGridAndCard('movies');
});
