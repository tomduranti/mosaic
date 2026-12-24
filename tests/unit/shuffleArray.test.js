import { expect, it } from 'vitest';
import { shuffleArray } from '@utils/index.js';

const arr = ['r', 'a', 'n', 'd', 'o', 'm'];

it('Should return the same elements', () => {
  expect(shuffleArray(arr)).toContain('r');
  expect(shuffleArray(arr)).toContain('a');
  expect(shuffleArray(arr)).toContain('n');
  expect(shuffleArray(arr)).toContain('d');
  expect(shuffleArray(arr)).toContain('o');
  expect(shuffleArray(arr)).toContain('m');
});

it('Should return an empty array if input is an empty array', () => {
  expect(shuffleArray([])).toStrictEqual([]);
});

it.each(['', {}, 0, 1, true, false, NaN, null, Infinity, -Infinity])(
  'Should return undefined if input is not an array',
  expected => {
    expect(shuffleArray(expected)).toBeUndefined();
  },
);
