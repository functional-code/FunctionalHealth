import { defineConfig } from 'vite';

export default defineConfig({
  envPrefix: ['VITE_', 'GEMINI_'],
  server: {
    port: 5174,
  },
});
