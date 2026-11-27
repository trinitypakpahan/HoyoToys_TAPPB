import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    // Di dalam vite.config.js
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
          { src: '/logo-hoyo.png', sizes: 'any', type: 'image/png' } // Ubah jadi 'any'
        ]
      }
    })
  ]
}
)