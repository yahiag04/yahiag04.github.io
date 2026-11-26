import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://yahiag04.github.io",
  output: "static",
  integrations: [mdx(), sitemap()],
});
