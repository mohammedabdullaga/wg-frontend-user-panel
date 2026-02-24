import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist'
  },
  server: {
    port: 5175,
    proxy: {
      '/api': {
        target: 'https://appleapi.playmetod.store',
        changeOrigin: true,
        secure: false
      }
    }
  }
});
