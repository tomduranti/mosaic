import { expect, it } from 'vitest';
import { formatYear } from '@utils/index.js';

it('Should return YYYY given different formats', () => {
    let pattern = '10-12-1999';
    expect(formatYear(pattern)).toBe('1999');
    pattern = '10-12-1999';
    expect(formatYear(pattern)).toBe('1999');
    pattern = '10 12 1999';
    expect(formatYear(pattern)).toBe('1999');
    pattern = '10.12.1999';
    expect(formatYear(pattern)).toBe('1999');
})

it('Should return undefined if argument is missing', () => {
    expect(formatYear()).toBeUndefined;
})

it('Should converts a numeric year to a string', () => {
    const pattern = 1999;
    expect(formatYear(pattern)).toBeTypeOf('string');
})
