import { notFound } from 'next/navigation'
import PageShell from '@/components/PageShell'
import Library from '@/components/Library'
import StructuredData from '@/components/StructuredData'
import routes from '@/generated/routes.json'
import { pageMetadata } from '@/lib/seo'

type Props = { params: { path: string[] } }
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(routes).map(url => ({ path: url.slice(1).split('/') }))
}

function lookup({ params }: Props) {
  const path = '/' + params.path.join('/')
  const route = routes[path as keyof typeof routes]
  if (!route) notFound()
  return { ...route, path }
}

export function generateMetadata(props: Props) {
  const route = lookup(props)
  return pageMetadata({ ...route, type: route.article ? 'article' : 'website', card: route.article ? route.key : undefined })
}

export default function LibraryPage(props: Props) {
  const route = lookup(props)
  return <PageShell>
    <StructuredData page={route.key} />
    <Library key={route.path} html={route.html} />
  </PageShell>
}
