<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const path = useRoute().path.replace(/\/$/, '')
const { data } = await useAsyncData('post-' + path, () => queryCollection('blog').path(path).first())
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Not Found', message: t('postMissing') })

const post = data.value
const links = post.body.toc?.links ?? []
function textOf(node: unknown): string {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.slice(2).map(textOf).join(' ')
  return ''
}
const minutes = Math.max(1, Math.ceil(post.body.value.map(textOf).join(' ').trim().split(/\s+/).length / 200))

useSeoMeta({
  title: post.title + ' · Steff Beckers',
  description: post.description,
  ogType: 'article',
  ogTitle: post.title,
  ogDescription: post.description,
  articlePublishedTime: post.date,
  author: 'Steff Beckers',
})
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BlogPosting',
      headline: post.title, datePublished: post.date, inLanguage: locale.value,
      description: post.description, keywords: post.tags,
      author: { '@type': 'Person', name: 'Steff Beckers', url: 'https://steffbeckers.com' },
    }).replace(/</g, '\\u003c'),
  }],
})
</script>

<template>
  <main id="top" class="wrap journal">
    <article>
      <header class="post-heading">
        <a class="link" :href="localePath('/blog')">← {{ t('allPosts') }}</a>
        <h1>{{ post.title }}</h1>
        <p class="byline"><time :datetime="post.date">{{ formatDate(post.date, locale) }}</time> · {{ t('reading', minutes) }}</p>
        <p class="journal-intro">{{ post.description }}</p>
      </header>
      <div class="post-body">
        <nav v-if="links.length" class="toc" aria-labelledby="toc-heading">
          <h2 id="toc-heading">{{ t('contents') }}</h2>
          <ul>
            <li v-for="link in links" :key="link.id">
              <a :href="'#' + link.id">{{ link.text }}</a>
              <ul v-if="link.children?.length">
                <li v-for="child in link.children" :key="child.id">
                  <a :href="'#' + child.id">{{ child.text }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
        <ContentRenderer class="prose" :value="post" />
      </div>
    </article>
    <a class="link" :href="localePath('/blog')">← {{ t('allPosts') }}</a>
  </main>
</template>
