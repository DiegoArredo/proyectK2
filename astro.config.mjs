// Configuración principal de Astro (equivalente a un settings.py minimalista en Django).
// Aquí activamos el plugin oficial de Tailwind CSS v4 para Vite (@tailwindcss/vite),
// que es la integración recomendada actualmente por Astro.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
