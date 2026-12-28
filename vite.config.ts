import { defineConfig } from "vite";

export default defineConfig({
  // Caminhos relativos: o site funciona na raiz de um domínio ou em uma subpasta, como no GitHub Pages.
  base: "./",
  build: { rollupOptions: { input: ["index.html", "en/index.html"] } },
});
