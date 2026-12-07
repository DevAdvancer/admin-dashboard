import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { hasAdminSession } from './lib/admin-session'

export async function middleware(request: NextRequest) {
  const signedIn = await hasAdminSession(request.cookies.get('adminToken')?.value, process.env.ADMIN_PASSWORD)

  if (request.nextUrl.pathname === '/login') {
    if (signedIn) {
      return NextResponse.redirect(new URL('/', request.url))
    }
    return NextResponse.next()
  }

  if (!signedIn) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
