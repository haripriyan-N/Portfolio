import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const HERO_IMAGE_SIZES = '(max-width: 407px) calc(100vw - 48px), 358px';

function heroWebpPreloadPlugin() {
  return {
    name: 'hero-webp-preload',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx?.bundle) return html;

        const bundleKeys = Object.keys(ctx.bundle);
        const findHeroAsset = (originalName, fallbackPattern) =>
          bundleKeys.find((key) => {
            const entry = ctx.bundle[key];
            if (
              entry?.names?.includes(originalName) ||
              entry?.originalFileNames?.some((name) => name.endsWith(`/${originalName}`))
            ) {
              return true;
            }
            return fallbackPattern.test(key);
          });

        const hari360 = findHeroAsset('hari-360.webp', /^assets\/hari-360-.*\.webp$/i);
        const hari540 = findHeroAsset('hari-540.webp', /^assets\/hari-540-.*\.webp$/i);
        const hari720 = findHeroAsset('hari.webp', /^assets\/hari-(?!(?:360|540)-).*\.webp$/i);

        const candidates = [
          [hari360, '360w'],
          [hari540, '540w'],
          [hari720, '720w'],
        ].filter(([asset]) => Boolean(asset));

        if (!candidates.length) return html;

        const imageSrcSet = candidates.map(([asset, descriptor]) => `/${asset} ${descriptor}`).join(', ');
        const preloadTag = `    <link rel="preload" as="image" imagesrcset="${imageSrcSet}" imagesizes="${HERO_IMAGE_SIZES}" fetchpriority="high" />\n`;
        return html.replace(
          '<link rel="preconnect" href="https://fonts.googleapis.com" />',
          `${preloadTag}    <link rel="preconnect" href="https://fonts.googleapis.com" />`
        );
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
