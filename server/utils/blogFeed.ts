import { queryCollection } from '@nuxt/content/server'
import { setResponseHeader, type H3Event } from 'h3'

function escapeXml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export async function blogFeed(event: H3Event, language: 'en' | 'nl') {
  const base = language === 'nl' ? '/nl/blog' : '/blog'
  const site = 'https://steffbeckers.com'
  const posts = await queryCollection(event, 'blog')
    .where('path', 'LIKE', base + '/%')
    .select('title', 'path', 'date', 'description')
    .order('date', 'DESC')
    .all()

  setResponseHeader(event, 'Content-Type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Steff Beckers · Blog</title>
<link>${site + base}</link>
<atom:link href="${site + base}.xml" rel="self" type="application/rss+xml" />
<description>Steff Beckers · Software developer</description>
<language>${language}</language>
${posts.map(post => `<item>
<title>${escapeXml(post.title)}</title>
<description>${escapeXml(post.description)}</description>
<link>${site + post.path}</link>
<guid>${site + post.path}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
</item>`).join('\n')}
</channel></rss>`
}
