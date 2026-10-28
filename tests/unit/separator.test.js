import { expect, it } from 'vitest';
import { separator } from '@utils/index.js';

it('Should return "separator separator--bigger"', () => {
  let size = 'somevalue';
  expect(separator(size)).toEqual('separator separator--bigger');
});

it('Should return "separator"', () => {
  let size = '';
  expect(separator(size)).toEqual('separator');
});
