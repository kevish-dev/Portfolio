import { absolute, indexable, posts } from '@/library/catalog.mjs'
import { projects } from '@/library/content.mjs'
import { SITE_URL } from '@/data/site'

export const dynamic = 'force-static'

// Next 14's sitemap serializer drops image entries.
export function GET() {
  const entries = indexable.map(key => {
    const image = key === 'About' ? 'avatar' : key === 'museum' ? 'study-sync' :
      key === 'love-leetcode' ? undefined : projects.find(p => p.slug === key)?.image
    const images = image ? [image + '.webp'] : []
    if (key === 'unchartedos') images.push('unchartedos-lyrics.png')
    if (key === 'neutron-2025') images.push('university-fest.webp')
    const media = images.map(file => '<image:image><image:loc>' + SITE_URL + '/images/' + file + '</image:loc></image:image>').join('')
    const modified = posts[key as keyof typeof posts]?.modified
    const lastmod = modified ? '<lastmod>' + modified + '</lastmod>' : ''
    return '<url><loc>' + absolute(key) + '</loc>' + lastmod + media + '</url>'
  })
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    entries.join('\n') + '\n</urlset>'
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
