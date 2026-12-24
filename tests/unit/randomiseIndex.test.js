import { expect, it, vi, afterEach } from 'vitest';
import { randomiseIndex } from '@utils/index.js';

afterEach(() => vi.restoreAllMocks());

const input = ['r', 'a', 'n', 'd', 'o', 'm'];
const math = value => vi.spyOn(Math, 'random').mockReturnValue(value);

it('Should return a positive number when Math.random is median', () => {
  math(0.5);
  expect(randomiseIndex(input)).toBe(3);
});

it('Should return a positive number when Math.random is upper boundary', () => {
  math(0.999);
  expect(randomiseIndex(input)).toBe(5);
});

it('Should return 0 Math.random is 0', () => {
  math(0);
  expect(randomiseIndex(input)).toBe(0);
});

it('Should return 0 when arr.length is 0', () => {
  math(1);
  expect(randomiseIndex([])).toBe(0);
});

it.each(['', true, false, 0, NaN, Infinity, -Infinity, undefined, null])(
  'Should return undefined when input is not an array',
  expected => {
    expect(randomiseIndex(expected)).toBeUndefined();
  },
);
