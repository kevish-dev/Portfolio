/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Resume PDFs are uploaded through a server action (Vercel caps request bodies at 4.5 MB).
    serverActions: { bodySizeLimit: '4.5mb' },
  },
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www\\.kevish\\.dev' }],
        destination: 'https://kevish.dev/:path*', permanent: true },
      { source: '/projects/university-fest', destination: '/projects/neutron-2025', permanent: true },
      { source: '/projects/university-fest/index.md', destination: '/projects/neutron-2025/index.md', permanent: true },
      { source: '/writing/sync-audio-across-macs', destination: '/blog/listen-together', permanent: true },
      { source: '/visitors', destination: '/blog/svg-visitor-counts', permanent: true },
    ]
  },
  async rewrites() {
    return [{ source: '/AGENTS.md', destination: '/agents.md' }]
  },
  async headers() {
    return [{
      source: '/:path*.:ext(md|txt|json|vcf|pdf)',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
    }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.jsdelivr.net',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
    ],
  },
}

module.exports = nextConfig
