// https://nuxt.com/docs/api/configuration/nuxt-config
import { caseStudies } from './app/data/site'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  app: {
    // Served from the root of the custom domain (mybenjamin.dev)
    baseURL: '/',
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#070a0c' }]
    }
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'dark',
    fallback: 'dark'
  },

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'error'
      }
    }
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', ...caseStudies.map(c => `/work/${c.slug}`), '/sitemap.xml']
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      // Closest free match for the reference's Switzer (commercial) + its Space Mono labels
      { name: 'Hanken Grotesk', provider: 'google', weights: [400, 500, 600] },
      { name: 'Space Mono', provider: 'google', weights: [400] }
    ]
  }
})
