import { pages, absolute, indexable, domain } from '../src/library/catalog.mjs'

const origin = process.argv[2] || 'http://127.0.0.1:3147'
const titles = new Set(), descriptions = new Set(), files = new Set(), links = new Map()
const errors = []
const contentLinks = new Set()
function check(value, message) {
  if (!value) errors.push(message)
}
async function get(path) {
  const response = await fetch(origin + path, {redirect:'manual'})
  check(response.status === 200, path + ' HTTP ' + response.status)
  return response
}
const sitemap = await (await get('/sitemap.xml')).text()
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
for (const [,image] of sitemap.matchAll(/<image:loc>(.*?)<\/image:loc>/g)) files.add(new URL(image).pathname)
check(files.size > 0, 'missing sitemap images')
check(urls.length === indexable.length, 'sitemap count')
for (const key of Object.keys(pages)) {
  if (key === 'Missing') continue
  const url = absolute(key), path = new URL(url).pathname
  const response = await get(path)
  const html = await response.text()
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const description = html.match(/name="description" content="([^"]+)"/)?.[1]
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)]
  const canonical = canonicals[0]?.[0].match(/\bhref="([^"]+)"/)?.[1]
  check(title && !titles.has(title), path+' duplicate or missing title')
  check(description && !descriptions.has(description), path+' duplicate or missing description')
  check(canonicals.length === 1 && canonical && new URL(canonical).href === url, path+' canonical')
  check((html.match(/<h1[ >]/g)||[]).length === 1, path+' H1')
  check(!html.includes('resume.kevish.dev'), path+' wrong origin')
  const data = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)?.[1]
  check(data && JSON.parse(data).url === url, path+' structured data')
  check(urls.includes(url) === indexable.includes(key), path+' sitemap')
  check(html.includes('name="robots" content="noindex') === !indexable.includes(key), path+' robots')
  if (indexable.includes(key)) {
    check(!/\b(noindex|none)\b/i.test(response.headers.get('x-robots-tag') || ''),path+' indexing blocked by header')
    // Sitewide navigation and the directory can mask pages with no related reading.
    if (key !== 'Sitemap') {
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || ''
      for (const [,href] of main.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
        const dest = new URL(href,url)
        if (dest.origin === domain && dest.pathname !== path) contentLinks.add(dest.pathname)
      }
    }
    const markdown = path.replace(/\/$/,'')+'/index.md'
    check(html.includes('href="'+domain+markdown+'"'), path+' alternate')
    files.add(markdown)
  }
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1]
  check(og?.startsWith(domain+'/'),path+' image')
  if (og) files.add(new URL(og).pathname)
  titles.add(title)
  descriptions.add(description)
  const destinations = []
  for (const [,href] of html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const dest = new URL(href,url)
    if (dest.origin === domain) destinations.push(dest.pathname)
  }
  links.set(path,destinations)
}
const seen = new Set(['/'])
for (const key of indexable) {
  const path = new URL(absolute(key)).pathname
  if (key !== 'Home' && key !== 'Sitemap') check(contentLinks.has(path),path+' lacks a link from another page’s main content')
}
for (const path of seen) {
  for (const dest of links.get(path) || []) {
    if (links.has(dest)) seen.add(dest)
    else files.add(dest)
  }
}
for (const path of links.keys()) check(seen.has(path),path+' unreachable')
for (const path of files) {
  const response = await get(path)
  if (path.endsWith('.md')) check(response.headers.get('x-robots-tag')?.includes('noindex'),path+' markdown indexing')
  if (path.startsWith('/cards/')) check(response.headers.get('content-type') === 'image/png',path+' card')
  await response.body?.cancel()
}
console.log(seen.size+' reachable pages, '+urls.length+' sitemap URLs, '+files.size+' linked resources')
if (errors.length) { console.error(errors); process.exitCode=1 }
