import { expect, it } from 'vitest';
import { separator } from '@utils/index.js';

it.each(['somevalue', 1, true, Infinity, -Infinity])(
  'Should return "separator separator--bigger" if input is %s',
  expected => {
    expect(separator(expected)).toEqual('separator separator--bigger');
  },
);

it.each(['', 0, false, null, undefined])(
  'Should return "separator" if input is %s',
  expected => {
    expect(separator(expected)).toEqual('separator');
  },
);
