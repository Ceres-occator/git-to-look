// @ts-check
import { defineConfig } from "astro/config";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE_CONFIG } from "./src/config/site.ts";

export default defineConfig({
  site: SITE_CONFIG.url,
  output: "static",
  integrations: [preact(), sitemap()],
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
