import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const root = '.output/public'
const read = path => readFileSync(join(root, path), 'utf8')
const sitemap = read('sitemap.xml')
const slugs = readdirSync('content/blog').filter(file => file.endsWith('.md')).map(file => file.slice(0, -3))
assert.ok(slugs.length > 0)

for (const lang of ['en', 'nl']) {
  const prefix = lang === 'nl' ? '/nl' : ''
  const other = lang === 'nl' ? '' : '/nl'
  const blog = prefix + '/blog'
  const cv = '/downloads/CV_Steff_Beckers_' + lang.toUpperCase() + '.pdf'
  const feed = read(blog + '.xml')
  const listing = read(blog + '/index.html')
  const home = read(prefix + '/index.html')
  assert.equal(feed.match(/<item>/g)?.length, slugs.length)
  assert.ok(feed.includes('<language>' + lang + '</language>'))
  assert.ok(home.includes('href="' + blog + '"'))
  assert.equal(home.split(cv).length - 1, 2)
  assert.ok(read(cv).startsWith('%PDF-'))
  assert.ok(read(prefix + '/cv/index.html').includes('url=' + cv))
  assert.ok(read(prefix + '/contact/index.html').includes('url=' + (prefix || '/') + '#contact'))
  const experiencePath = lang === 'nl' ? '/nl/ervaring' : '/experience'
  assert.ok(read(experiencePath + '/index.html').includes('url=' + (prefix || '/') + '#experience'))
  for (const id of ['experience', 'projects', 'electricity', 'contact']) {
    assert.ok(home.includes('id="' + id + '"'), id)
    assert.ok(home.includes('id="' + id + '-title"'), id)
    assert.ok(home.includes('aria-labelledby="' + id + '-title"'), id)
    const target = id === 'contact' ? '#contact' : (prefix || '/') + '#' + id
    assert.ok(listing.includes('href="' + target + '"'), target)
  }
  assert.ok(existsSync(join(root, lang === 'nl' ? 'share-nl.jpg' : 'share.jpg')))

  for (const slug of slugs) {
    const path = blog + '/' + slug
    assert.ok(existsSync('content' + path + '.md'))
    assert.ok(listing.includes('href="' + path + '"'), path)
    assert.ok(feed.includes('<link>https://steffbeckers.com' + path + '</link>'), path)
    assert.ok(sitemap.includes('<loc>https://steffbeckers.com' + path + '</loc>'), path)
  }

  for (const suffix of ['', '/credits', '/blog', ...slugs.map(slug => '/blog/' + slug)]) {
    const path = prefix + suffix
    const html = read(path + '/index.html')
    const switchTarget = (other + suffix) || '/'
    assert.ok(html.includes('lang="' + (lang === 'nl' ? 'nl-BE' : 'en') + '"'), path)
    assert.ok(html.includes('class="language" href="' + switchTarget + '"'), path)
    assert.ok(html.includes('rel="canonical" href="https://steffbeckers.com' + path + '"'), path)
    assert.ok(html.includes('href="' + cv + '"'), path)
    assert.ok(!html.includes('>undefined<'), path)
    for (const [, url] of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) {
      assert.ok(existsSync(join(root, url)), url)
    }
    for (const [, hash] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes('id="' + hash + '"'), path + '#' + hash)
    }
  }
  console.log(lang.toUpperCase() + ' · ' + slugs.length + ' articles, language switch, alternate CV, sitemap, RSS, internal anchors and images OK')
}
