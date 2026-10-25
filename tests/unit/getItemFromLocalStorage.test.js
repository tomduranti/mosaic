import { expect, it, beforeEach } from 'vitest';
import { getItemFromLocalStorage } from '@utils/index.js';

beforeEach(() => localStorage.clear());

it('Should return the parsed value when the key exists', () => {
    localStorage.setItem('storedId', JSON.stringify('this is a test'));
    expect(getItemFromLocalStorage()).toBe('this is a test');
});

it('Should return null when the key is missing', () => {
    expect(getItemFromLocalStorage()).toBeNull();
});
