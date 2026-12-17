import { useEffect } from 'react'
import { site } from '../data/content'

// Keeps <head> in step with the page while people move around the app.
// The first load already has the right tags: scripts/seo.mjs writes them
// into each route's HTML at build time from the same data.

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

export function usePageMeta({ title, description, path = '/', noindex = false }) {
  useEffect(() => {
    const url = site.url + (path === '/' ? '/' : path)
    const desc = description ?? site.description
    document.title = title ?? site.title

    setMeta('name', 'description', desc)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    setMeta('property', 'og:title', document.title)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', document.title)
    setMeta('name', 'twitter:description', desc)

    const canonical = document.head.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', url)
  }, [title, description, path, noindex])
}
