import sitemap from "@astrojs/sitemap";
import { paraglideVitePlugin as paraglide } from "@inlang/paraglide-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [
      tailwindcss(),
      paraglide({
        project: "./project.inlang",
        outdir: "./src/paraglide",
      }),
    ],
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } },
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
    }),
  ],
  prefetch: true,
  build: {
    inlineStylesheets: "auto",
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
  },
  site: "https://kjulo.github.io",
});
