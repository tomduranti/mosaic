import { describe, expect, vi, it, beforeEach, afterEach } from 'vitest';
import { getDataFromApi } from '@utils/index.js';

const mockFetch = vi.fn();
global.fetch = mockFetch;


describe('getDataFromApi', () => {

    beforeEach(() => mockFetch.mockClear());

    it('should fetch data sucessfully', async () => {
        const recentMovies = { id: 123, title: 'Super recent movie' };
        mockFetch.mockResolvedValueOnce({
            ok: true,
            status: 200,
            json: () => Promise.resolve(recentMovies),
        });

        const data = await getDataFromApi('trending_movies');

        expect(mockFetch).toHaveBeenCalledTimes(1);
        expect(mockFetch.mock.calls[0][0].href).toBe('https://api.themoviedb.org/3/trending/movie/day');
        expect(data).toEqual(recentMovies);
    });

    it('should handle API errors gracefully', async () => {
        const consoleErrorSpy = vi.spyOn(console, 'error')
        mockFetch.mockResolvedValueOnce({
            ok: false,
            status: 500,
        });

        await getDataFromApi('trending_movies');
        expect(consoleErrorSpy).toHaveBeenCalledWith('Response status: 500');
    });
});