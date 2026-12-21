import type { Metadata } from 'next'
import { SITE_NAME } from '@/data/site'

export const publicRobots: Metadata['robots'] = {
  index: true, follow: true,
  googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
}

export const feeds = { 'application/rss+xml': '/feed.xml', 'application/feed+json': '/feed.json' }

export function pageMetadata({ title, description, path, type = 'website', card, index = true }: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article' | 'profile'
  card?: string
  index?: boolean
}): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : title + ' | ' + SITE_NAME
  const image = { url: card ? '/cards/' + card : '/opengraph-image', width: 1200, height: 630, alt: card ? fullTitle : SITE_NAME + ' · Software Engineer' }
  return {
    title: { absolute: fullTitle },
    description,
    robots: index ? publicRobots : { index: false, follow: true },
    alternates: { canonical: path, types: { ...feeds, ...(index && { 'text/markdown': path + '/index.md' }) } },
    openGraph: { type, url: path, siteName: SITE_NAME, locale: 'en_US', title: fullTitle, description, images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, site: '@kevishdotdev', creator: '@kevishdotdev', images: [image] },
  }
}
