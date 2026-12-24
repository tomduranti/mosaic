import { expect, it } from 'vitest';
import { getPosterUrl } from '@utils/index.js';

it('Should return url path', () => {
  expect(getPosterUrl('/example')).toEqual(
    'https://image.tmdb.org/t/p/w500/example',
  );
});

it.each(['', 0, false, NaN, undefined, null])(
  'Should return undefined if input is %s',
  expected => {
    expect(getPosterUrl(expected)).toBeUndefined();
  },
);
