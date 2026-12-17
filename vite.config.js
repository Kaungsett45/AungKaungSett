import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Absolute, so deep links like /blogs/blog-1 still find /assets/*.
  base: "/",
  build: {
    minify: "terser",
    chunkSizeWarningLimit: 550,
    rollupOptions: {
      output: {
        // Libraries change rarely; separate chunks stay cached across deploys.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (id.includes("/three/")) return "three";
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion";
          if (id.includes("react-router") || id.includes("@remix-run")) return "router";
          if (id.includes("/react") || id.includes("/scheduler/")) return "react";
        },
      },
    },
  },
});
