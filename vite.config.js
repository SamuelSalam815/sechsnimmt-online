import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Vite empties its output directory on each build, so the client keeps a
  // directory of its own beside the compiled server in dist/server.
  build: { outDir: 'dist/client' },
});
