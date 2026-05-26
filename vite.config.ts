import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/avatar-world/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icons/*.png", "assets/**/*"],
      manifest: {
        name: "아바타 월드",
        short_name: "아바타",
        description: "우리 가족 아바타 월드",
        lang: "ko",
        orientation: "landscape",
        display: "fullscreen",
        background_color: "#FFF7E6",
        theme_color: "#FFB74D",
        start_url: "/avatar-world/",
        scope: "/avatar-world/",
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,jpg,svg,mp3,woff2}"],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
});
