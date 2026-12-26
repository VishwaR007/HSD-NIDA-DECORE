// Writes one full HTML page per language into dist (English at /, Kannada at /kn/),
// with its own title, description, structured data and share tags, plus robots.txt and sitemap.xml.
// The live address comes from Netlify's own URL variable; set SITE_URL to override it or when building elsewhere.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { business, content, languages, render } from '../dist-ssr/entry-server.js'

const site = (process.env.SITE_URL || (process.env.NETLIFY && process.env.URL) || '').replace(/\/+$/, '')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const codes = { en: 'en-IN', kn: 'kn' }
const alternates = [...Object.entries(languages), ['x-default', '/']]

const schema = (t) => ({
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: business.name,
  alternateName: business.nameKn,
  description: t.meta.description,
  telephone: business.phoneIntl,
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    addressLocality: 'Hosadurga',
    addressRegion: 'Karnataka',
    postalCode: business.pin,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: business.latitude, longitude: business.longitude },
  hasMap: business.map,
  areaServed: ['Hosadurga', 'Chitradurga district'],
  sameAs: [business.instagram],
  makesOffer: [...t.services.map((s) => s.title), ...t.range.groups.flatMap((g) => g.items)].map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name },
  })),
  ...(site && { '@id': `${site}/#business`, url: `${site}/`, image: `${site}/images/nida-decore-share.jpg` }),
})

const head = (lang, t) =>
  [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${lang}_IN" />`,
    `<meta property="og:site_name" content="Nida Decore" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(site
      ? [
          `<link rel="canonical" href="${site}${languages[lang]}" />`,
          ...alternates.map(([l, path]) => `<link rel="alternate" hreflang="${l}" href="${site}${path}" />`),
          `<meta property="og:url" content="${site}${languages[lang]}" />`,
          `<meta property="og:image" content="${site}/images/nida-decore-share.jpg" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(schema(t)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

const template = readFileSync('dist/index.html', 'utf8')
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`index.html: ${find} not found`)
  return html.replace(find, () => value)
}

for (const [lang, path] of Object.entries(languages)) {
  const t = content[lang]
  let html = swap(template, /<html lang="[^"]*">/, `<html lang="${codes[lang]}">`)
  html = swap(html, /<title>.*?<\/title>/s, `<title>${esc(t.meta.title)}</title>`)
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(t.meta.description)}" />`)
  html = swap(html, /<!--head-->/, head(lang, t))
  html = swap(html, /<!--app-->/, render(lang))
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, html)
}

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`)
if (site) {
  const links = alternates.map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${p}"/>`).join('')
  const urls = Object.values(languages).map((p) => `  <url><loc>${site}${p}</loc>${links}</url>\n`).join('')
  writeFileSync(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}</urlset>\n`,
  )
} else {
  console.warn('SITE_URL not set: canonical and language links, share image and sitemap.xml were left out.')
}
rmSync('dist-ssr', { recursive: true })
