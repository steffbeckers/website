import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog').select('path').all()
  const paths = ['/', '/nl', '/blog', '/nl/blog', ...posts.map(post => post.path)]
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => '<url><loc>https://steffbeckers.com' + encodeURI(path) + '</loc></url>').join('\n')}
</urlset>`
})
