import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import hikawatiHandler from './api/hikawati';

function hikawatiDevApiPlugin(): Plugin {
  return {
    name: 'hikawati-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/hikawati', async (req, res) => {
        await hikawatiHandler(
          req as unknown as Parameters<typeof hikawatiHandler>[0],
          res as unknown as Parameters<typeof hikawatiHandler>[1]
        );
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), hikawatiDevApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
          lenis: ['lenis'],
          icons: ['lucide-react'],
          three: ['three'],
        },
      },
    },
  },
});
