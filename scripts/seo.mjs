// Runs after `vite build`. Gives every route its own HTML file with the
// right <head> (title, description, canonical, Open Graph, JSON-LD), so
// search engines and link previews see the correct page even before any
// JavaScript runs. Also writes sitemap.xml, robots.txt and 404.html.
//
// Firebase serves /blogs/blog-1 from dist/blogs/blog-1.html (cleanUrls).
// Page data comes from src/data/content.js, the same source the app uses.

import fs from 'node:fs'
import path from 'node:path'
import { notesPage, posts, site } from '../src/data/content.js'

const DIST = path.resolve('dist')
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)
const abs = (p) => site.url + p

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function replaceOnce(html, re, value, label) {
  if (!re.test(html)) throw new Error(`seo.mjs: no ${label} tag in index.html`)
  return html.replace(re, value)
}

function setTag(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*" />`)
  return replaceOnce(html, re, `<meta ${attr}="${key}" content="${esc(value)}" />`, key)
}

function render({ path: p, title, description, type = 'website', robots, jsonLd, lang }) {
  const url = abs(p)
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`, 'title')
  html = setTag(html, 'name', 'description', description)
  html = setTag(html, 'property', 'og:title', title)
  html = setTag(html, 'property', 'og:description', description)
  html = setTag(html, 'property', 'og:url', url)
  html = setTag(html, 'property', 'og:type', type)
  html = setTag(html, 'name', 'twitter:title', title)
  html = setTag(html, 'name', 'twitter:description', description)
  if (robots) html = setTag(html, 'name', 'robots', robots)
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, 'canonical')
  if (lang) html = html.replace('<html lang="en">', `<html lang="${lang}">`)
  if (jsonLd) {
    const block = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`
    html = html.replace('</head>', block)
  }
  return html
}

function write(file, html) {
  const out = path.join(DIST, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

const person = { '@id': `${site.url}/#person` }
const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
})

// Home: dist/index.html already carries the home tags; re-render to be sure
// it matches content.js.
write('index.html', render({ path: '/', title: site.title, description: site.description }))

// Notes index.
write(
  'blogs.html',
  render({
    path: '/blogs',
    title: notesPage.title,
    description: notesPage.description,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          '@id': `${abs('/blogs')}#blog`,
          url: abs('/blogs'),
          name: notesPage.title,
          description: notesPage.description,
          inLanguage: 'my',
          author: person,
          blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(`/blogs/${p.slug}`), datePublished: p.published })),
        },
        crumbs([['Home', '/'], ['Notes', '/blogs']]),
      ],
    },
  })
)

// Each post.
for (const post of posts) {
  const p = `/blogs/${post.slug}`
  write(
    `blogs/${post.slug}.html`,
    render({
      path: p,
      title: `${post.title} — Aung Kaung Sett`,
      description: post.description,
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': `${abs(p)}#post`,
            mainEntityOfPage: abs(p),
            headline: post.title,
            alternativeHeadline: post.titleMy,
            description: post.description,
            inLanguage: 'my',
            datePublished: post.published,
            dateModified: post.published,
            image: abs(site.image),
            author: person,
            publisher: person,
          },
          crumbs([['Home', '/'], ['Notes', '/blogs'], [post.title, p]]),
        ],
      },
    })
  )
}

// Unknown URLs: Firebase serves this with a real 404 status; the app then
// shows its own not-found page.
write(
  '404.html',
  render({ path: '/404', title: 'Page not found — Aung Kaung Sett', description: 'This page doesn’t exist, or it moved.', robots: 'noindex, follow' })
)

// Sitemap: only real, indexable pages.
const urls = [
  { loc: '/', lastmod: today, priority: '1.0' },
  { loc: '/blogs', lastmod: posts.map((p) => p.published).sort().at(-1), priority: '0.6' },
  ...posts.map((p) => ({ loc: `/blogs/${p.slug}`, lastmod: p.published, priority: '0.5' })),
]
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${abs(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`
)

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`)

console.log(`seo: wrote ${posts.length + 2} pages, 404.html, sitemap.xml (${urls.length} urls), robots.txt`)
