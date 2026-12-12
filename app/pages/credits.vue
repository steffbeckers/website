<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('credits') + ' · Steff Beckers', description: () => t('photoSource') })
</script>

<template>
  <main id="top" class="wrap credits-page">
    <a class="link" :href="localePath('/') + '#electricity'">{{ t('back') }}</a>
    <h1>{{ t('credits') }}</h1>
    <p>{{ t('photoSource') }}</p>
    <ul>
      <li><a href="https://commons.wikimedia.org/wiki/File:Hand_reaching_to_turn_on_light_switch_on_textured_wall.jpg">Shixart1985</a>, <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></li>
    </ul>
  </main>
</template>
