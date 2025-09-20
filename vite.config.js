import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  container: {
    center: true,
    padding: {
      DEFAULT: "1rem",
      sm: "2rem",
    },
  },
})