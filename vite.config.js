import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    open: true,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
    },
  },
  css: {
    devSourcemap: true,
    preprocessorOptions: {
      scss: {
        sourceMap: true,
      },
    },
  },
  build: {
    sourcemap: true,
  },
})
