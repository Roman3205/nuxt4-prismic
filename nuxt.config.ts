import { apiEndpoint, repositoryName } from "./slicemachine.config.json";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui', "@nuxtjs/prismic"],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  prismic: {
    endpoint: apiEndpoint || repositoryName
  },

  ui: {
    theme: {
      colors: [
        'primary',
        'secondary',
        'black',
        'gray',
        'info',
        'success',
        'warning',
        'error'
      ]
    }
  }
})