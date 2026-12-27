import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  appType: "mpa",
  build: {
    chunkSizeWarningLimit: 2500, // The list of 200,000 tokens is large and loads separately.
    rolldownOptions: { input: ["index.html", "tokens/index.html"] }, // One file for every topic
  },
});
