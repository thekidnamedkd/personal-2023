import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { SITE } from "./src/site.ts";

// Printed so every build log shows which address went into canonicals and share tags.
console.info(`site: ${SITE}`);

export default defineConfig({
  site: SITE,
  trailingSlash: "always",
  // Pages load on hover or tap, before the click lands.
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
