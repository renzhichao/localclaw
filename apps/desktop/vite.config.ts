import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@localclaw/gateway': path.resolve(__dirname, '../../packages/gateway/src'),
      '@localclaw/skills': path.resolve(__dirname, '../../packages/skills/src'),
      '@localclaw/models': path.resolve(__dirname, '../../packages/models/src'),
      '@localclaw/types': path.resolve(__dirname, '../../packages/types/src'),
      '@localclaw/ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
  },
  root: 'src/renderer',
  build: {
    outDir: '../../dist/renderer',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
  },
});
