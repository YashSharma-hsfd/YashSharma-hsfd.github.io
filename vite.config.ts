import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [tailwindcss(), reactRouter()],
  server: {
    // Lets the dev server be shared through an ngrok tunnel for previews.
    // Leading dot matches any subdomain, so a new tunnel URL keeps working.
    allowedHosts: [".ngrok-free.dev", ".ngrok-free.app", ".ngrok.app"],
  },
})
