import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tw from "@tailwindcss/vite"
import { viteSingleFile } from "vite-plugin-singlefile"
import path from "path"
export default defineConfig({
  plugins: [react(), tw(), viteSingleFile()],
  resolve: { alias: { cn: path.resolve(import.meta.dirname, "src/lib/cn.ts"), "@": path.resolve(import.meta.dirname, "src") } },
})
