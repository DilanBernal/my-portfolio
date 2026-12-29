// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import editor from '@animatorkit/editor/vite';
// https://astro.build/config
export default defineConfig({
  fonts: [{
    provider: fontProviders.local(),
    name: "montserrat",
    cssVariable: "--font-montserrat",
    options: {
      variants: [{
        src: ['./src/assets/fonts/Montserrat/Montserrat-VariableFont_wght.ttf'],
        weight: '100 900',
        style: 'normal'
      }]
    }
  }],
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
  },
  vite: {
    plugins: [tailwindcss(), editor({ docked: false })]
  }
});