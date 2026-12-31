import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['rsbetexch-logo.png', 'rsbetexch-bg.png'],
      manifest: {
        name: "RsBetExch – Pakistan's No.1 Betting Exchange",
        short_name: 'RsBetExch',
        description: "Pakistan's No.1 Sports Betting & Casino Exchange Platform",
        theme_color: '#0a001e',
        background_color: '#0a001e',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        lang: 'ur-PK',
        icons: [
          { src: '/rsbetexch-logo.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/rsbetexch-logo.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB limit
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts-cache', expiration: { maxEntries: 10, maxAgeSeconds: 31536000 } },
          },
          {
            urlPattern: /^https:\/\/cdn\.jsdelivr\.net\/.*/i,
            handler: 'CacheFirst',
            options: { cacheName: 'jsdelivr-cache', expiration: { maxEntries: 10, maxAgeSeconds: 2592000 } },
          },
        ],
      },
    }),
  ],

  // ── Refresh pe 404 fix (dev mode) ──────────
  server: {
    historyApiFallback: true,
  },
})
