import type { Metadata } from 'next'
import './globals.css'
import './lab.css'
import './library.css'
import './audit.css'
import './projects.css'
import InteractionAudio from '@/components/InteractionAudio'
import ViewTracker from '@/components/ViewTracker'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
} from '@/data/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Kevish Sewliya — Backend and macOS Software Engineer',
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  manifest: '/site.webmanifest',
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : {},
  },
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Kevish Sewliya — Backend and macOS Software Engineer',
    description: SITE_DESCRIPTION,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kevish Sewliya — Backend and macOS Software Engineer',
    description: SITE_DESCRIPTION,
    site: '@kevishdotdev',
    creator: '@kevishdotdev',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "try{if(!location.pathname.startsWith('/admin')&&localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}" }} /></head>
      <body>
        {children}
        <ViewTracker analytics={process.env.VERCEL === '1'} countHomepage={Boolean(process.env.HEROCOUNT_ID)} />
        <InteractionAudio />
      </body>
    </html>
  )
}
