// @ts-check
import {defineConfig} from "astro/config"

import cloudflare from "@astrojs/cloudflare"

import expressiveCode from "astro-expressive-code"

import mdx from "@astrojs/mdx"

// https://astro.build/config
export default defineConfig({
  output: "static",
  adapter: cloudflare({prerenderEnvironment: "workerd", configPath: "./wrangler.jsonc"}),
  integrations: [expressiveCode(), mdx()],

  vite: {
    optimizeDeps: {include: ["astro-expressive-code"]},
  },
})
