import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

// Auto-copy screenshots from the agent directory to public/project-images
try {
  const mediaDir = "C:/Users/sutar/.gemini/antigravity-ide/brain/0e61a58c-56de-4aa9-abe2-2eecb1c04ffb";
  const targetDir = "c:/Users/sutar/OneDrive/Desktop/Project/Portflio/public/project-images";

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const fileMap = {
    "media__1784557355096.png": "sara-preview.png",
    "media__1784557400948.png": "cold-storage-preview.png",
    "media__1784557400996.png": "engiworld-preview.png",
    "media__1784557401021.png": "timetable-preview.png"
  };

  for (const [srcName, destName] of Object.entries(fileMap)) {
    const srcPath = path.join(mediaDir, srcName);
    const destPath = path.join(targetDir, destName);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`[Auto-Copy] Copied ${srcName} -> ${destName}`);
    } else {
      console.log(`[Auto-Copy] Source file not found: ${srcPath}`);
    }
  }
} catch (error) {
  console.error("[Auto-Copy] Error copying screenshots:", error);
}

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
        },
        assetFileNames: "assets/[name]-[hash][extname]",
        chunkFileNames: "assets/[name]-[hash].js",
        entryFileNames: "assets/[name]-[hash].js",
      },
    },
  },
});

