import { expect, it } from 'vitest';
import { shuffleArray } from '@utils/index.js';

it('Should return the same elements', () => {
    const arr = ['r', 'a', 'n', 'd', 'o', 'm'];
    expect(shuffleArray(arr)).toContain('r');
    expect(shuffleArray(arr)).toContain('a');
    expect(shuffleArray(arr)).toContain('n');
    expect(shuffleArray(arr)).toContain('d');
    expect(shuffleArray(arr)).toContain('o');
    expect(shuffleArray(arr)).toContain('m');
})
