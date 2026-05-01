import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const outputDir = path.resolve(__dirname, "../../output");

export default defineConfig({
  root: path.resolve(__dirname),
  base: process.env.VITE_BASE_PATH ?? "/",
  plugins: [react()],
  define: {
    __STORYBOOK_LOCAL_URL__: JSON.stringify(process.env.STORYBOOK_URL ?? "http://localhost:6006"),
    __STORYBOOK_THEME__: JSON.stringify("cars24"),
  },
  build: {
    outDir: path.resolve(__dirname, "../../dist"),
    emptyOutDir: true,
  },
  server: {
    port: 3456,
    open: true,
    // Serve output dir so catalog JSON is accessible at /
    fs: { allow: [outputDir, path.resolve(__dirname, "../..")] },
  },
  // Make output dir available as static assets during dev and build
  publicDir: outputDir,
});
