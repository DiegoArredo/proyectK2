// Configuración principal de Astro (equivalente a un settings.py minimalista en Django).
// Aquí activamos el plugin oficial de Tailwind CSS v4 para Vite (@tailwindcss/vite)
// e incrustamos el CSS en el HTML final (`inlineStylesheets: 'always'`) para evitar
// peticiones bloqueadas por adblockers/DNS y maximizar la velocidad en sitios One-Page.
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
