import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'HoyoToys',
        short_name: 'HoyoToys',
        description: 'Aplikasi Penjualan Merchandise HoyoVerse Official',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: '/logo-hoyo.png', sizes: '192x192', type: 'image/png' },
          { src: '/logo-hoyo.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})