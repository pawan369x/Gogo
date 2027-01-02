const SITE_URL = 'https://gogotourtravles.com'
const DEFAULT_IMAGE = `${SITE_URL}/images/taxi-fleet-real.jpg`

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', url)
}

export function applySeoMeta({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  breadcrumbName,
  schemas = [],
}) {
  const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`
  const fullUrl = `${SITE_URL}${cleanPath}`

  document.title = title
  upsertMeta('name', 'description', description)
  upsertCanonical(fullUrl)

  // Open Graph & Twitter preview tags
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:site_name', 'GOGO Tour and Travel')
  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:url', fullUrl)
  upsertMeta('property', 'og:image', image.startsWith('http') ? image : `${SITE_URL}/${image.replace(/^\//, '')}`)

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)

  const graph = [...schemas]
  if (breadcrumbName && cleanPath !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumbName, item: fullUrl },
      ],
    })
  }

  let scriptEl = null
  if (graph.length > 0) {
    scriptEl = document.createElement('script')
    scriptEl.type = 'application/ld+json'
    scriptEl.setAttribute('data-seo-ld', cleanPath)
    scriptEl.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    })
    document.head.appendChild(scriptEl)
  }

  return () => {
    if (scriptEl && document.head.contains(scriptEl)) {
      document.head.removeChild(scriptEl)
    }
  }
}
