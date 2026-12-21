import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, verifySessionToken } from '@/lib/session'

export const config = { matcher: ['/admin/:path*','/mcp','/api/views'] }

export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === '/mcp' || req.nextUrl.pathname === '/api/views') {
    if (req.method !== 'POST') return NextResponse.next()
    const endpoint = req.nextUrl.pathname === '/mcp' ? 'mcp' : 'counter'
    return NextResponse.rewrite(new URL('/api/' + endpoint, req.url))
  }
  const isLogin = req.nextUrl.pathname === '/admin/login'
  const ok = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value)

  const res = !ok && !isLogin
    ? NextResponse.redirect(new URL('/admin/login', req.url))
    : ok && isLogin
      ? NextResponse.redirect(new URL('/admin', req.url))
      : NextResponse.next()

  res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  res.headers.set('Cache-Control', 'no-store')
  return res
}
