import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: __dirname,
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: Number(process.env.KZPPP_PORT ?? 5174),
    strictPort: true,
  },
  build: {
    outDir: '../../public/kzppp',
    emptyOutDir: true,
  },
});
