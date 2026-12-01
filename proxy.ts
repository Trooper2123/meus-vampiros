import { NextResponse, type NextRequest } from 'next/server'
import { auth0 } from './lib/auth0'

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  if (pathname === '/em-construcao') return NextResponse.next()

  const availablePages = ['/', '/auth/login', '/auth/logout', '/create-characters']
  const isAvailablePage = availablePages.includes(pathname) || pathname.startsWith('/auth/')
  const isStaticAsset = /\.[^/]+$/.test(pathname)

  if (!pathname.startsWith('/api/') && !isStaticAsset && !isAvailablePage) {
    return NextResponse.rewrite(new URL('/em-construcao', request.url))
  }

  if (!process.env.AUTH0_DOMAIN || !process.env.AUTH0_CLIENT_ID || !process.env.AUTH0_SECRET || !process.env.AUTH0_CLIENT_SECRET) {
    return NextResponse.json(
      { error: 'Autenticação não configurada. Defina as variáveis AUTH0_* no ambiente.' },
      { status: 500 }
    )
  }

  try {
    return await auth0.middleware(request)
  } catch (error) {
    console.error('[v0] Auth0 proxy falhou:', error)
    return NextResponse.json(
      { error: 'Falha na autenticação.' },
      { status: 500 }
    )
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
}
