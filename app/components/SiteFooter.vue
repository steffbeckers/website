<script setup lang="ts">
import { contact } from '~/data/portfolio'
const { t } = useI18n()
const localePath = useLocalePath()
const { sections, cv } = usePortfolio()
</script>

<template>
  <footer id="contact" class="footer closing footer--columns" aria-labelledby="contact-title">
    <div class="wrap">
      <div class="closing__cta close--type">
        <div class="section-head">
          <h2 id="contact-title">{{ t('contact') }}</h2>
          <p>{{ t('contactLead') }}</p>
        </div>
        <a class="btn btn--primary btn--xl" :href="'mailto:' + contact.email">{{ contact.email }} <ArrowIcon /></a>
      </div>
      <div class="closing__links">
        <div class="grid">
          <div class="span-6">
            <a class="nav__logo" :href="localePath('/') + '#top'"><span class="mark" data-mark="ring" aria-hidden="true" />Steff Beckers</a>
            <p class="footer__lede">Tessenderlo-Ham, {{ t('country') }}</p>
          </div>
          <div class="footer__col span-3">
            <h3>Portfolio</h3>
            <ul>
              <li v-for="section in sections" :key="section.id"><a :href="section.href">{{ section.name }}</a></li>
            </ul>
          </div>
          <div class="footer__col span-3">
            <h3>{{ t('profiles') }}</h3>
            <ul>
              <li><a :href="contact.github">GitHub</a></li>
              <li><a :href="contact.linkedin">LinkedIn</a></li>
              <li><a :href="cv" download>{{ t('download') }}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__legal">
          <span>© {{ new Date().getFullYear() }} Steff Beckers</span>
          <span>{{ t('rights') }}</span>
          <a class="credits" :href="localePath('/credits')">{{ t('photo') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>
