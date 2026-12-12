<script setup lang="ts">
import { projects } from '~/data/portfolio'
</script>

<template>
  <section id="projects" class="section" aria-labelledby="projects-title">
    <div class="wrap">
      <h2 id="projects-title">{{ $t('projects') }}</h2>
      <div class="grid projects">
        <a v-for="project in projects" :key="project.slug" class="card card--open span-6" :href="project.url">
          <h3>{{ project.title }} <ArrowIcon /></h3>
          <p>{{ $t(project.description) }}</p>
          <div class="browser">
            <div class="browser__bar" aria-hidden="true">
              <div class="signals"><i /><i /><i /></div>
              <img :src="'/assets/img/' + project.slug + '.png'" alt="" width="15" height="15" loading="lazy">
              {{ project.url.replace(/^https:\/\/www\.|\/$/g, '') }}
            </div>
            <div class="browser__screen">
              <img class="frame__img" :src="'/assets/img/' + project.slug + '.webp'"
                :srcset="'/assets/img/' + project.slug + '-640.webp 640w, /assets/img/' + project.slug + '.webp 1280w'"
                sizes="(max-width: 719px) calc(100vw - 48px), (max-width: 1023px) calc(100vw - 96px), (max-width: 1440px) calc(50vw - 92px), 628px"
                width="1280" height="576" loading="lazy" decoding="async" data-source="client" data-subject="website" :alt="$t('homepage', { title: project.title })">
            </div>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
