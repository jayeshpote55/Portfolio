// Writes per-route HTML (correct meta for crawlers and link previews), 404.html, sitemap and robots.
import { readFileSync, writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'
import { seo } from '../src/config/seo.js'

const env = { ...loadEnv('production', process.cwd(), 'VITE_'), ...process.env }
const vercel = env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
const base = (env.VITE_SITE_URL || vercel || '').replace(/\/$/, '')
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route, [title, description], noindex) {
  let html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + esc(description))
    .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + esc(title))
    .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + esc(description))
  let extra = ''
  if (noindex) extra = '<meta name="robots" content="noindex" />'
  else if (base) extra = `<link rel="canonical" href="${base}${route}" /><meta property="og:url" content="${base}${route}" /><meta property="og:image" content="${base}/og.svg" />`
  return html.replace('</head>', () => `${extra}</head>`)
}

for (const [route, meta] of Object.entries(seo)) {
  writeFileSync(`dist/${route === '/' ? 'index' : route.slice(1)}.html`, page(route, meta))
}
writeFileSync('dist/404.html', page('/404', ['Page not found | Jayesh Pote', 'This page does not exist.'], true))

let robots = 'User-agent: *\nAllow: /\n'
if (base) {
  const urls = Object.keys(seo).map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  robots += `Sitemap: ${base}/sitemap.xml\n`
} else {
  console.warn('! VITE_SITE_URL not set: sitemap.xml, canonical and og:image skipped')
}
writeFileSync('dist/robots.txt', robots)
