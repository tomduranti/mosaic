import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/mosaic/',
  server: {
    proxy: {
      '/api': {
        target: 'https://api.themoviedb.org/3',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, ''),
      },
    },
  },
  resolve: {
    alias: {
      '@atoms': path.resolve(import.meta.dirname, 'src/components/atoms'),
      '@molecules': path.resolve(
        import.meta.dirname,
        'src/components/molecules',
      ),
      '@organisms': path.resolve(
        import.meta.dirname,
        'src/components/organisms',
      ),
      '@templates': path.resolve(
        import.meta.dirname,
        'src/components/templates',
      ),
      '@pages': path.resolve(import.meta.dirname, 'src/pages'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
      '@base': path.resolve(import.meta.dirname, 'src/scss/base'),
      '@abstract': path.resolve(import.meta.dirname, 'src/scss/abstract'),
      '@utils': path.resolve(import.meta.dirname, 'src/utils'),
      '@testutils': path.resolve(import.meta.dirname, 'tests/utils'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['tests/setup.js'],
    include: ['tests/{unit,ui}/**/*.{test,spec}.{js,jsx}'],
  },
});
