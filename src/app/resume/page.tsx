import StructuredData from '@/components/StructuredData'
import { newerUpload, packagedResume } from '@/lib/resume.mjs'
import ResumeView from './ResumeView'
import { pageMetadata } from '@/lib/seo'
import { RESUME_BUCKET, dbSelect, isSupabaseConfigured, storagePublicUrl } from '@/lib/supabase'

export const metadata = pageMetadata({
  title: 'Software Engineering Résumé',
  description: 'Resume of Kevish Sewliya, software engineer and student at Newton School of Technology. View it online or download the PDF.',
  path: '/resume',
})

export const revalidate = 3600

const DOWNLOAD_NAME = 'Kevish_Sewliya_Resume.pdf'

async function latestResume() {
  if (!isSupabaseConfigured()) return null
  try {
    const [row] = await dbSelect<{ path: string; created_at: string }>('resume_versions', 'select=path,created_at&order=created_at.desc&limit=1', {
      next: { revalidate: 3600 },
    })
    return newerUpload(row) ? storagePublicUrl(RESUME_BUCKET, row.path) : null
  } catch (e) {
    console.error(e)
    return null
  }
}

export default async function ResumePage() {
  const url = await latestResume()
  return (
    <>
      <StructuredData page="Resume" />
      <ResumeView
        pdfUrl={url ?? packagedResume}
        downloadUrl={url ? url + '?download=' + DOWNLOAD_NAME : packagedResume}
        downloadName={DOWNLOAD_NAME}
      />
    </>
  )
}
