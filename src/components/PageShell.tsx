import Header from './Header'
import Footer from './Footer'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="wrap inner">{children}</main>
      <Footer />
    </>
  )
}
