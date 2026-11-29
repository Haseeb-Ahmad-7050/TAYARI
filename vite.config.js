import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: '/TAYARI/',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@constants": path.resolve(__dirname, "./src/constants"),
      "@data": path.resolve(__dirname, "./src/data"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "ui-shell": [
            "./src/components/AppShell.jsx",
            "./src/components/icons.jsx",
          ],
          "shared-ui": ["./src/components/SharedUI.jsx"],
          "hooks": [
            "./src/hooks/useTimer.js",
            "./src/hooks/useQuestionNavigation.js",
            "./src/hooks/useResultsCalculation.js",
          ],
        },
      },
    },
  },
});
