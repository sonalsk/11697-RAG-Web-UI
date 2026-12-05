import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const target = env.VITE_API_URL || 'http://localhost:8000';

  return {
    // Relative asset paths so the build works from a sub-path like
    // https://<user>.github.io/<repo>/ (GitHub Pages).
    base: './',
    plugins: [react()],
    server: {
      proxy: {
        // Used when VITE_USE_PROXY=true, to get around CORS during development.
        '/api': {
          target,
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  };
});
