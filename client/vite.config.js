import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    // Split CSS per chunk for faster page loads
    cssCodeSplit: true,

    // Warn when a chunk exceeds 500kb
    chunkSizeWarningLimit: 500,

    rollupOptions: {
      output: {
        // Vendor splitting — browser caches these separately from app code
        manualChunks: {
          // Core React runtime — rarely changes
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Animation library — large, isolate it
          'vendor-motion': ['framer-motion'],
          // Icons — tree-shaken per page, but worth isolating
          'vendor-icons': ['lucide-react'],
          // 3D / scroll libraries — very large, isolate
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-gsap': ['gsap'],
          'vendor-lenis': ['lenis'],
        },
      },
    },
  },

  // Optimise dev server
  server: {
    port: 5173,
    strictPort: false,
  },
});
