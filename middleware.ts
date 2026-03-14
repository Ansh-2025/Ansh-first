import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // In development/testing mode, allow all routes without authentication
  // This allows direct access to demo accounts
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|icon|apple-icon|favicon).*)'],
}
