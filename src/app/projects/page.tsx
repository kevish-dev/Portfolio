import StructuredData from '@/components/StructuredData'
import PageShell from '@/components/PageShell'
import Work from '@/components/Work'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Backend, macOS and Developer Tools',
  description: 'Engineering case studies by Kevish Sewliya, from Context-Portal and UnchartedOS to mentor bookings at PeerSupport and travel operations at Hangover Trails.',
  path: '/projects',
})

export default function ProjectsPage() {
  return (
    <PageShell>
      <StructuredData page="Projects" />
      <Work archive />
    </PageShell>
  )
}
