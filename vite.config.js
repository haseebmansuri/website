import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset and photo paths relative so the build works on any static host.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { sourcemap: false, minify: "esbuild" },
  esbuild: { legalComments: "none", drop: ["console", "debugger"] },
});
