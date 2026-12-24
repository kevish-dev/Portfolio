import Header from './Header'
import Footer from './Footer'
import MotionMain from './MotionMain'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <MotionMain className="wrap inner">{children}</MotionMain>
      <Footer />
    </>
  )
}
