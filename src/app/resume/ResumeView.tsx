import resume from '@/generated/resume.json'
import Library from '@/components/Library'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Download } from 'lucide-react'

export default function ResumeView({ pdfUrl, downloadUrl, downloadName }: { pdfUrl: string; downloadUrl: string; downloadName: string }) {
  return (
    <div className="resume-page">
      <Header />
      <main className="wrap pt-8">
        <div className="entry-line mb-8">
          <h1 className="text-2xl font-medium tracking-tight">Software engineering résumé</h1>
          <a href={downloadUrl} download={downloadName} data-action="resume" className="solid text-sm print:hidden">
            <Download size={16} aria-hidden="true" /> Download PDF
          </a>
        </div>
        <div id="printable"><Library html={resume} /></div>
        <details className="mt-8 print:hidden">
          <summary>Preview the PDF</summary>
          <iframe loading="lazy" src={pdfUrl} className="w-full h-[80vh] rounded-xl" title="PDF résumé of Kevish Sewliya" />
        </details>
      </main>
      <Footer />
    </div>
  )
}
