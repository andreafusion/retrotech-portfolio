// astro.config.mjs
import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  compressHTML: true,
  build: {
    inlineStylesheets: "auto"
  },
  vite: {
    build: {
      cssMinify: true
    },
    resolve: {
      alias: {
        // ✅ Ruta absoluta real usando URL nativa — sin imports de Node
        "@": new URL("./src", import.meta.url).pathname
      }
    }
  }
});
