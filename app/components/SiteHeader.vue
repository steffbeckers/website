<script setup lang="ts">
import { contact } from '~/data/portfolio'

const { sections } = usePortfolio()
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const other = computed(() => locale.value === 'nl' ? 'en' : 'nl')
const currentSection = ref(route.path.startsWith(localePath('/blog')) ? 'blog' : '')
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) currentSection.value = entry.target.id
    }
  }, { rootMargin: '-15% 0px -70% 0px' })
  document.querySelectorAll('main > section, #contact').forEach(section => observer?.observe(section))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <header class="nav nav--centre">
    <div class="wrap nav__bar">
      <a class="skip-link" href="#top">{{ t('skip') }}</a>
      <a class="nav__logo" :href="localePath('/') + '#top'">
        <img src="/assets/img/steff.webp" alt="" width="36" height="36" loading="lazy" data-source="client" data-subject="Steff Beckers">
        Steff Beckers
      </a>
      <nav class="nav__links" :aria-label="t('nav')">
        <div v-for="section in sections" :key="section.id" class="nav__item">
          <a class="nav__link" :href="section.href" :aria-current="currentSection === section.id ? 'location' : undefined">{{ section.name }}</a>
        </div>
      </nav>
      <div class="nav__actions">
        <a class="language" :href="switchLocalePath(other)" :hreflang="other" :aria-label="t('switch')" :title="t('switch')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.3" ry="10" /><path d="M2 12h20" />
          </svg>
          {{ other.toUpperCase() }}
        </a>
        <a class="nav__link" :href="contact.github" aria-label="GitHub">
          <img data-icon="github" src="/assets/icons/github.svg" alt="" loading="lazy" width="22" height="22">
        </a>
        <a class="btn btn--primary" href="#contact">{{ t('contact') }} <ArrowIcon /></a>
      </div>
      <button class="nav__toggle" type="button" aria-expanded="false" :aria-label="t('menu')">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 6h16M2 14h16" /></svg>
      </button>
    </div>
  </header>
</template>
