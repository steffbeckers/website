const site = 'https://steffbeckers.com/'
const redirects = {
  '/cv': '/downloads/CV_Steff_Beckers_EN.pdf',
  '/nl/cv': '/downloads/CV_Steff_Beckers_NL.pdf',
  '/experience': '/#experience',
  '/nl/ervaring': '/nl#experience',
  '/contact': '/#contact',
  '/nl/contact': '/nl#contact',
}

export default defineNuxtConfig({
  compatibilityDate: '2026-12-12',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n', '@nuxt/content'],
  i18n: {
    baseUrl: site,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', file: 'en.json' },
      { code: 'nl', language: 'nl-BE', file: 'nl.json' },
    ],
  },
  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: { highlight: { theme: 'github-dark', langs: ['powershell'] } },
    },
  },
  routeRules: Object.fromEntries(Object.entries(redirects).map(([route, target]) => [route, { redirect: target }])),
  nitro: {
    prerender: {
      routes: ['/nl', '/blog', '/nl/blog', '/blog.xml', '/nl/blog.xml', '/sitemap.xml', ...Object.keys(redirects)],
    },
  },
  app: {
    head: {
      htmlAttrs: {
        'data-type': 'software',
        'data-tone': 'dark',
        'data-motion': '',
        'data-ground': 'sky',
        'data-buttons': 'pill',
        'data-radius': 'soft',
      },
      meta: [
        { name: 'theme-color', content: '#0c1110' },
        { name: 'page-type', content: 'software' },
        { name: 'site-kind', content: 'software' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'preload', as: 'font', href: '/assets/fonts/geist.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', href: '/assets/fonts/geist-mono.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
        ...['assets/system', 'assets/motion/motion', 'assets/backgrounds/backgrounds', 'assets/layout/layout', 'assets/icons/icon', 'portfolio']
          .map(name => ({ rel: 'stylesheet' as const, href: '/' + name + '.css' })),
      ],
      script: [
        { innerHTML: "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)" },
      ],
    },
  },
})
