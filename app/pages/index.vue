<script setup lang="ts">
import { contact } from '~/data/portfolio'

const { t } = useI18n()
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person',
      name: 'Steff Beckers', jobTitle: 'Software Developer',
      url: 'https://steffbeckers.com/', sameAs: [contact.linkedin, contact.github],
      knowsAbout: ['.NET', 'Angular', 'Nuxt', 'DevOps'],
    }),
  }],
})
useSeoMeta({
  title: 'Steff Beckers · Software developer',
  description: () => t('description'),
  ogTitle: 'Steff Beckers · Software developer',
  ogDescription: () => t('description'),
})
</script>

<template>
  <main id="top">
    <ProfileHero />
    <CareerList />
    <ProjectShowcase />
    <ElectricalWork />
  </main>
</template>
