import { expect, it, vi, afterEach } from 'vitest';
import { randomiseIndex } from '@utils/index.js';

afterEach(() => vi.restoreAllMocks());

it('Should return a positive number when Math.random is median', () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    expect(randomiseIndex(['r', 'a', 'n', 'd', 'o', 'm'])).toBe(3);
})

it('Should return a positive number when Math.random is upper boundary', () => {
    vi.spyOn(Math, "random").mockReturnValue(0.999);
    expect(randomiseIndex(['r', 'a', 'n', 'd', 'o', 'm'])).toBe(5);
})

it('Should return 0 Math.random is 0', () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    expect(randomiseIndex(['r', 'a', 'n', 'd', 'o', 'm'])).toBe(0);
})

it('Should return 0 when arr.length is 0', () => {
    vi.spyOn(Math, "random").mockReturnValue(1);
    expect(randomiseIndex([])).toBe(0);
})
