import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Так как репозиторий называется 'ship', базовый путь должен быть таким:
  base: '/ship/', 
});