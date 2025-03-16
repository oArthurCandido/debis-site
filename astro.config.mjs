// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  site: "https://debis-site.vercel.app",
  integrations: [mdx(), sitemap(), react()],
  server: {
    host: true,
    port: 4321, // porta que você está usando
  },
  vite: {
    server: {
      hmr: {
        clientPort: 443,
      },
      strictPort: true,
      allowedHosts: [
        "7333-2804-14d-9e87-4c1c-edf6-9381-7180-225b.ngrok-free.app",
      ],
    },
  },
});
