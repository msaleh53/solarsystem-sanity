// @ts-check
import {defineConfig} from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sanity from '@sanity/astro'

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? 'qqwonwiw'
const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? 'production'

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sanity({
      projectId,
      dataset,
      useCdn: false,
      apiVersion: '2025-02-19',
    }),
  ],
})