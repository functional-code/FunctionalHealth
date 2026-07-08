import { defineConfig } from 'vite';

export default defineConfig({
  base: '/aurora/',
  envPrefix: ['VITE_', 'GEMINI_'],
  server: {
    port: 5174,
  },
});
