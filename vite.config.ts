import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // Where the app lives on the web server. "/" for Vercel or a custom domain;
  // GitHub Pages serves it from "/<repo-name>/", which the deploy workflow sets via BASE_PATH.
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Quietly download new versions in the background and use them on the next launch.
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'favicon-48.png', 'apple-touch-icon.png'],
      // The "manifest" tells phones how to install the app: name, icon, colors…
      manifest: {
        name: 'Punchi',
        short_name: 'Punchi',
        description: 'Cute digital punch cards for your habits.',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone', // open full-screen, without browser bars
        orientation: 'portrait',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          // Android may crop icons into circles/squircles; this version keeps the star safely inside.
          { src: 'maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      // The service worker saves these files on the phone so the app opens offline.
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png}', '**/*-latin-*.woff2'],
        // Fonts' extra alphabets (Vietnamese, Cyrillic…) aren't pre-downloaded…
        globIgnores: ['**/*-latin-ext-*'],
        // …but if one is ever needed, keep it after the first use.
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 60 } },
          },
        ],
      },
    }),
  ],
})
