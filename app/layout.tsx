import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { MobileBottomNav } from '@/components/layout/mobile-bottom-nav'
import { Toaster } from '@/components/ui/toaster'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://madhoz.in'),
  title: {
    default: 'Madho Artificial - Beautiful Artificial Jewellery & Decorative Flowers',
    template: '%s | Madho Artificial',
  },
  description:
    'Shop premium artificial jewellery including earrings, bangles, necklace sets, bridal jewellery, and beautiful decorative artificial flowers. Free shipping on orders above ₹999.',
  keywords: [
    'artificial jewellery',
    'imitation jewellery',
    'artificial flowers',
    'decorative flowers',
    'bridal jewellery',
    'Indian jewellery',
    'jhumkas',
    'kundan jewellery',
    'wedding jewellery',
    'home decor',
  ],
  authors: [{ name: 'Madho Artificial' }],
  creator: 'Madho Artificial',
  publisher: 'Madho Artificial',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://madhoz.in',
    siteName: 'Madho Artificial',
    title: 'Madho Artificial - Beautiful Artificial Jewellery & Decorative Flowers',
    description:
      'Shop premium artificial jewellery and beautiful decorative artificial flowers. Best quality, affordable prices.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Madho Artificial - Jewellery & Flowers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Madho Artificial - Beautiful Artificial Jewellery & Decorative Flowers',
    description:
      'Shop premium artificial jewellery and decorative flowers at best prices.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1816' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <Footer />
        <CartDrawer />
        <MobileBottomNav />
        <Toaster />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
