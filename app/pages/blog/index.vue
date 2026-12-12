<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const base = localePath('/blog')
const { data: posts } = await useAsyncData('posts-' + locale.value, () =>
  queryCollection('blog')
    .where('path', 'LIKE', base + '/%')
    .select('title', 'path', 'date', 'description')
    .order('date', 'DESC')
    .all(),
)

useSeoMeta({
  title: 'Blog · Steff Beckers',
  description: () => t('blogLead'),
  ogTitle: 'Blog · Steff Beckers',
  ogDescription: () => t('blogLead'),
})
</script>

<template>
  <main id="top" class="wrap journal">
    <div class="heading-row">
      <h1>Blog<span class="cursor" aria-hidden="true">_</span></h1>
      <a class="link rss" :href="base + '.xml'" :aria-label="t('rss')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="5" cy="19" r="1.25" fill="currentColor" /><path d="M4 4c9 0 16 7 16 16M4 11a9 9 0 0 1 9 9" />
        </svg>
        RSS
      </a>
    </div>
    <p class="journal-intro">{{ t('blogLead') }}</p>
    <ul class="post-list">
      <li v-for="post in posts" :key="post.path">
        <a :href="post.path">
          <time :datetime="post.date">{{ formatDate(post.date, locale) }}</time>
          <div>
            <h2>{{ post.title }}</h2>
            <p>{{ post.description }}</p>
          </div>
          <ArrowIcon />
        </a>
      </li>
    </ul>
  </main>
</template>
