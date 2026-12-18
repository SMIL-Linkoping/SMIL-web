import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import remarkReadingTime from "remark-reading-time";

import sanity from "@sanity/astro";

export default defineConfig({
  site: "https://smil.se",
  integrations: [sitemap(), icon(), mdx(), 
    sanity({
      projectId: "k7qg1olp",
      dataset: "production",
      useCdn: false, // for static builds
    })
  ],
  markdown: {
    remarkPlugins: [
      remarkReadingTime,
      () => {
        return function (_tree, file) {
          file.data.astro.frontmatter.minutesRead =
            file.data.readingTime.minutes;
        };
      },
    ],
  },
  i18n: {
    defaultLocale: "sv",
    locales: ["sv"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  // build: {
  //   inlineStylesheets: "always",
  // },
  vite: {
     plugins: [tailwindcss()],
  },
});