import { expect, it } from 'vitest';
import { separator } from '@utils/index.js';

it('Should return "separator separator--bigger"', () => {
    let size = true || 'somevalue' || 1;
    expect(separator(size)).toEqual('separator separator--bigger');
})

it('Should return "separator"', () => {
    let size = false || '' || 0 || undefined || null;
    expect(separator(size)).toEqual('separator');
})