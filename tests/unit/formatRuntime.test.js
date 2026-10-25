import { expect, it } from 'vitest';
import { formatRuntime } from '@utils/index.js';

it("Should return hours given runtime", () => {
    expect(formatRuntime(120)).toBe("2h");
})

it("Should return hours and minutes given runtime", () => {
    expect(formatRuntime(121)).toBe("2h 1m");
})

it("Should return undefined if runtime is not given", () => {
    expect(formatRuntime()).toBeUndefined;
})