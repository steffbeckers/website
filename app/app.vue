<script setup lang="ts">
const head = useLocaleHead({ seo: true })
const { locale } = useI18n()
useSeoMeta({
  ogImage: () => 'https://steffbeckers.com/' + (locale.value === 'nl' ? 'share-nl.jpg' : 'share.jpg'),
  ogImageAlt: 'Steff Beckers · Software developer',
})
const localePath = useLocalePath()
useHead(() => ({
  htmlAttrs: head.value.htmlAttrs,
  link: [
    ...(head.value.link || []),
    { rel: 'alternate', type: 'application/rss+xml', title: 'Steff Beckers · Blog', href: localePath('/blog') + '.xml' },
  ],
  meta: head.value.meta,
}))

// Enhance the server-rendered page once Vue has hydrated the menu and tabs.
onMounted(() => {
  for (const module of ['system', 'motion/motion']) {
    const script = document.createElement('script')
    script.type = 'module'
    script.src = '/assets/' + module + '.js'
    document.body.append(script)
  }
})
</script>

<template>
  <SiteHeader />
  <NuxtPage />
  <SiteFooter />
</template>
