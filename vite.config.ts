import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const root = import.meta.dirname;

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.tsx"],
    restoreMocks: true,
  },
  build: {
    rollupOptions: {
      input: {
        app: resolve(root, "index.html"),
        voiceSearch: resolve(root, "voice_ai_search_home/code.html"),
        predictions: resolve(root, "predicted_product_results/code.html"),
        productDetail: resolve(root, "3d_product_detail_view/code.html"),
        checkout: resolve(root, "cart_express_checkout/code.html"),
      },
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/")) return "three";
          if (id.includes("node_modules/@react-three/fiber/")) {
            return "react-three-fiber";
          }
          return undefined;
        },
      },
    },
  },
});
