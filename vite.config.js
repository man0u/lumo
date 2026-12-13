import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";
export default {
  publicDir: "static",
  build: { outDir: "public" },
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Lumo Learn",
        short_name: "Lumo",
        theme_color: "#7148ef",
        background_color: "#ffffff",
        icons: [192, 512].map((n) => ({
          src: "/icon" + n + ".png",
          sizes: n + "x" + n,
          type: "image/png",
        })),
      },
      workbox: {
        globPatterns: ["**/*.{woff2,js,css,svg,png,html}"],
        runtimeCaching: [
          {
            urlPattern: /\/api\/courses$/,
            handler: "NetworkFirst",
            options: { cacheName: "lumo-courses" },
          },
        ],
      },
    }),
  ],
};
