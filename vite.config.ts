import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // 👈 ¡Rutas relativas! Esto arregla el /assets/ por ./assets/
  build: {
    outDir: 'dist',
  },
});