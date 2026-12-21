import StructuredData from '@/components/StructuredData'
import PageShell from '@/components/PageShell'
import Work from '@/components/Work'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Backend, macOS and Developer Tools',
  description: 'Selected software projects by Kevish Sewliya, from native Mac apps to open-source developer tools.',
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
