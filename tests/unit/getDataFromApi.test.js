import { describe, expect, vi, it, afterEach } from 'vitest';
import { getDataFromApi } from '@utils/index.js';

global.fetch = vi.fn();

describe('getDataFromApi', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('Should fetch data successfully', async () => {
    const mockResults = { id: 123, title: 'Super cool movie' };
    fetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: () => mockResults
    });
    const data = await getDataFromApi('trending_movies');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch.mock.calls[0][0].href).toBe('https://api.themoviedb.org/3/trending/movie/day');
    expect(data).toEqual(mockResults);
  });

  it('Should handle API errors gracefully', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error');
    fetch.mockResolvedValue({ ok: false, status: 500 });
    await getDataFromApi('trending_movies');
    expect(consoleErrorSpy).toHaveBeenCalledWith('Response status: 500');
    console.log(fetch.calls);
  });
});
