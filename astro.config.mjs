// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://zambranomateo224-dev.github.io",
  base: "/tc2-blok",
  vite: {
    plugins: [tailwindcss()],
  },
});
