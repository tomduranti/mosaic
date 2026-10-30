import { expect, it } from 'vitest';
import { formatYear } from '@utils/index.js';

it.each(['10-12-1999', '10-12-1999', '10 12 1999', '10.12.1999'])(
  'Should return YYYY given different formats',
  expected => {
    expect(formatYear(expected)).toBe('1999');
  },
);

it('Should convert a numeric input to a string', () => {
  expect(formatYear(1999)).toBeTypeOf('string');
});

it.each(['', null, undefined, NaN])(
  'Should return undefined given an %s input',
  expected => {
    expect(formatYear(expected)).toBeUndefined();
  },
);
