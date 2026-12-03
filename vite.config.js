import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function heroWebpPreloadPlugin() {
  return {
    name: 'hero-webp-preload',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx?.bundle) return html;
        const hariAsset = Object.keys(ctx.bundle).find((key) =>
          /^assets\/hari-.*\.webp$/i.test(key)
        );
        if (!hariAsset) return html;
        const preloadTag = `    <link rel="preload" as="image" href="/${hariAsset}" fetchpriority="high" />\n`;
        return html.replace('<link rel="preconnect" href="https://fonts.googleapis.com" />', `${preloadTag}    <link rel="preconnect" href="https://fonts.googleapis.com" />`);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), heroWebpPreloadPlugin()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
});
