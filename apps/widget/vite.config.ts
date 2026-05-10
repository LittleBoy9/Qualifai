import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [preact()],
  build: {
    lib: {
      entry: 'src/main.tsx',
      name: 'QualifaiWidget',
      fileName: 'qualifai-widget',
      formats: ['iife']
    }
  }
});

