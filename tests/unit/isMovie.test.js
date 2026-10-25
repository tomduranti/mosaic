import { expect, it } from 'vitest';
import { isMovie } from '@utils/index.js';

it('Should return true if the object contains "movie"', () => {
    let objectTest = {
        media_type: 'movie',
    };
    expect(isMovie(objectTest)).toBe(true);
})

it('Should return true if the object contains video which is not undefined', () => {
    let objectTest = {
        video: 'somestring'
    };
    expect(isMovie(objectTest)).toBe(true);
})

it('Should return false if the object does not contain "movie" nor video has value', () => {
    let objectTest = {
        media_type: 'somestring',
        video: undefined
    };
    expect(isMovie(objectTest)).toBe(false);
})