import { test, expect } from '@playwright/test';
import {
  navbar,
  searchbar,
  getGridAndCard,
  mockApi,
  mockMovie,
  mockTvShow,
} from '../shared/shared.js';

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await mockApi(page, [mockMovie, mockTvShow]);
    page.on('pageerror', e => console.log(e.stack));
    await page.goto('/');
  });

  test('should have URL', async ({ page }) => {
    await expect(page).toHaveURL('http://localhost:5173/mosaic/home');
  });

  test('should see carousel', async ({ page }) => {
    await expect(page.getByTestId('carousel')).toBeVisible();
  });

  navbar();
  searchbar();
  getGridAndCard('trending items');
});
