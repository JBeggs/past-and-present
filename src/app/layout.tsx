import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { Inter, Playfair_Display } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import { getPublicSiteBranding } from '@/lib/public-site-branding'
import { SITE_TITLE } from '@/lib/seo-metadata'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/contexts/ToastContext'
import { CartProvider } from '@/contexts/CartContext'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner'

function resolveMetadataBase(): URL | undefined {
  const site = (process.env.NEXT_PUBLIC_SITE_URL || '').trim()
  if (site) {
    try {
      const normalized = site.endsWith('/') ? site.slice(0, -1) : site
      return new URL(normalized)
    } catch {
      /* ignore */
    }
  }
  if (process.env.VERCEL_URL) {
    try {
      const host = process.env.VERCEL_URL.replace(/^https?:\/\//, '').replace(/\/$/, '')
      return new URL(`https://${host}`)
    } catch {
      return undefined
    }
  }
  return undefined
}

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

// Get dynamic metadata from database - exported so Next.js calls it (avoids blocking layout)
export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = resolveMetadataBase()
  const { siteName, description } = await getPublicSiteBranding()
  const title = SITE_TITLE

  return {
    ...(metadataBase ? { metadataBase } : {}),
    title,
    description,
    icons: {
      icon: '/favicon.png',
    },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName,
      images: [{ url: '/favicon.png', width: 512, height: 512, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/favicon.png'],
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const pathname = headersList.get('x-pathname') || ''
  const isThermalPrintPage =
    pathname.includes('/admin/print-flyers') || pathname.includes('/admin/share-flyers')

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <head>
        <meta name="format-detection" content="telephone=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased bg-vintage-background`}>
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              {isThermalPrintPage ? (
                children
              ) : (
                <div className="min-h-screen flex flex-col">
                  <Header />
                  <main className="flex-1">
                    {children}
                  </main>
                  <Footer />
                </div>
              )}
              {!isThermalPrintPage ? <CookieConsentBanner /> : null}
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}
