import { structured } from '@/library/metadata.mjs'

export default function StructuredData({ page }: { page: string }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(structured(page)).replace(/</g, '\\u003c'),
  }} />
}
