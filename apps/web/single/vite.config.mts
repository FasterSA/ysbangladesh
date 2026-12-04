// Builds the entire web app (public site, dashboards, admin) into ONE self-contained HTML file.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "node:path";

const here = import.meta.dirname;
export default defineConfig({
  root: here,
  plugins: [react(), tailwindcss(), viteSingleFile({ removeViteModuleLoader: true })],
  resolve: {
    alias: [
      { find: /^next\/link$/, replacement: path.resolve(here, "shims/link.tsx") },
      { find: /^next\/navigation$/, replacement: path.resolve(here, "shims/navigation.ts") },
      { find: /^@ysb\/shared$/, replacement: path.resolve(here, "../../../packages/shared/src/index.ts") },
      { find: /^@\//, replacement: path.resolve(here, "../src") + "/" },
    ],
    dedupe: ["react", "react-dom"],
  },
  build: { outDir: path.resolve(here, "dist"), emptyOutDir: true, assetsInlineLimit: 100_000_000, cssCodeSplit: false, chunkSizeWarningLimit: 10_000 },
  server: { fs: { allow: [path.resolve(here, "../../..")] } },
});
