import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    testIgnore: '**/unit/**',
    fullyParallel: true,
    globalTimeout: 60 * 60 * 1000,
    use: { baseURL: 'http://localhost:5173' },
    webServer: {
        command: 'npm run dev',
        url: 'http://localhost:5173',
        reuseExistingServer: true,
    },
});