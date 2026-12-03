import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/postcss';
export default defineConfig({
  site: 'https://auramusic.net',
  output: 'static',
  vite: { css: { postcss: { plugins: [tailwindcss()] } } }
});
