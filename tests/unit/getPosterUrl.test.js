import { expect, it } from 'vitest';
import { getPosterUrl } from '@utils/index.js';

it('Should return url path', () => {
    let path = '/example';
    expect(getPosterUrl(path)).toEqual('https://image.tmdb.org/t/p/w500/example');
})

it('Should return null', () => {
    let size = '' || undefined || null;
    expect(getPosterUrl(size)).toBeNull;
})