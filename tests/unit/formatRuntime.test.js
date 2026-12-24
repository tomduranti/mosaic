import { expect, it } from 'vitest';
import { formatRuntime } from '@utils/index.js';

it('Should return hours given runtime', () => {
  expect(formatRuntime(120)).toBe('2h');
});

it('Should return hours and minutes given runtime', () => {
  expect(formatRuntime(121)).toBe('2h 1m');
});

it.each(['', null, undefined, NaN, Infinity, -Infinity, [], {}])(
  'Should return undefined given an %s input',
  expected => {
    expect(formatRuntime(expected)).toBeUndefined();
  },
);
