import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    svelte({
      compilerOptions: {
        customElement: true
      }
    })
  ],
  build: {
    emptyOutDir: false,
    lib: {
      entry: "src/main.ts",
      fileName: () => "zdd-chat.js",
      formats: ["es"],
      name: "ZddChat"
    },
    outDir: "../ZuesDigitalDesigns/wwwroot/js"
  }
});