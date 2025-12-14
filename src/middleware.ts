import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { i18n } from './i18n-config'

function getLocale(request: NextRequest): string | undefined {
    // Simple logic to detect locale. 
    // For now, prioritize returning 'el' as default unless explicit 'en' is requested via other means 
    // or simple accept-language header check (optional, but requested structure implies explicit paths)

    // Real implementation commonly uses libraries like @formatjs/intl-localematcher
    // but for simplicity and robustness without external heavy monitoring:
    const negotiatorHeaders: Record<string, string> = {}
    request.headers.forEach((value, key) => (negotiatorHeaders[key] = value))

    // Hardcoded default for now as we want Greek Default
    return i18n.defaultLocale
}

export function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname

    // Check if there is any supported locale in the pathname
    const pathnameIsMissingLocale = i18n.locales.every(
        (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
    )

    // Redirect if there is no locale
    if (pathnameIsMissingLocale) {
        const locale = getLocale(request)

        // e.g. incoming request is /products
        // The new URL is now /el/products
        return NextResponse.redirect(
            new URL(
                `/${locale}${pathname === '/' ? '' : pathname}`,
                request.url
            )
        )
    }
}

export const config = {
    // Matcher ignoring `/_next/`, `/api/`, and static files
    matcher: ['/((?!api|_next/static|_next/image|images|videos|favicon.ico).*)'],
}
