import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// BASE_PATH lets the same code build for GitHub Pages ("/SDG-11-E-Waste/") or any other host ("/").
const base = process.env.BASE_PATH || '/';

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['icons/favicon-32.png', 'icons/apple-touch-icon.png', 'icons/icon.svg'],
      manifest: {
        name: 'EcoSort — Smart Waste Guide',
        short_name: 'EcoSort',
        description: 'Know your waste. Sort it right. Search or scan any item to find its bin, and find e-waste drop-off points in Bengaluru.',
        lang: 'en-IN',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'any',
        background_color: '#06150a',
        theme_color: '#06150a',
        categories: ['education', 'utilities', 'lifestyle'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Scan an item', short_name: 'Scan', url: `${base}#search`, icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Find a drop-off point', short_name: 'Drop-off', url: `${base}#dropoff`, icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
        ],
      },
      workbox: {
        // The whole app (incl. the scanner code) is cached on install so it opens offline.
        globPatterns: ['**/*.{js,css,html,png,svg,ico,webmanifest}'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            // Photo recogniser engine (large .wasm), cached after first use
            urlPattern: ({ url }) => url.pathname.endsWith('.wasm'),
            handler: 'CacheFirst',
            options: { cacheName: 'recogniser-wasm', expiration: { maxEntries: 4 } },
          },
          {
            // Photo recogniser runtime (onnxruntime-web .wasm from jsDelivr); the model itself is cached by Transformers.js.
            urlPattern: ({ url }) =>
              url.hostname === 'cdn.jsdelivr.net',
            handler: 'CacheFirst',
            options: {
              cacheName: 'recogniser-runtime',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ url }) => url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  // The photo recogniser runs in a module worker that loads Transformers.js
  worker: { format: 'es' },
  server: {
    port: 3000,
    open: false,
  },
});
