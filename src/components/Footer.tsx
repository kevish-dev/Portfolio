import Preferences from './Preferences'
import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { socialUrls } from '@/data/site'

export default function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className="wrap site-footer">
      <div className="footer-links more-links">
        <Link href="/sitemap">All pages</Link>
        <Link href="/experience">Experience</Link>
        <Link href="/open-source">Open source</Link>
        <Link href="/blog">Notes</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/hire">Hire me</Link>
        <Link href="/guestbook">Guestbook</Link>
        <a href="/feed.xml">RSS</a>
      </div>
      <Preferences />
      <div className="footer-links">
        {home
          ? <a href="#top">Back to top <ArrowUp size={15} /></a>
          : <Link href="/contact">Get in touch <ArrowUpRight size={15} /></Link>}
        <a href={socialUrls.github}>GitHub</a>
        <a href={socialUrls.linkedin}>LinkedIn</a>
        <a href={socialUrls.leetcode}>LeetCode</a>
        <a href={socialUrls.x}>X</a>
        <a href={socialUrls.instagram}>Instagram</a>
        <a href={socialUrls.codeforces}>Codeforces</a>
      </div>
      <div className="copyright">
        <span>© {new Date().getFullYear()} Kevish Sewliya</span>
        {!home && <a href="#top">Back to top ↑</a>}
      </div>
    </footer>
  )
}
