import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/common/WhatsAppButton'
import BackToTop from '@/components/common/BackToTop'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Sawim Gym | Premium Fitness in Addis Ababa',
  description: 'Transform your body and life at Sawim Gym. Modern equipment, certified trainers, and affordable membership in Tulu Dimtu, Addis Ababa, Ethiopia.',
  keywords: 'gym, fitness, gym addis ababa, fitness center, personal training, weightlifting, cardio, yoga, zumba',
  authors: [{ name: 'Sawim Gym' }],
  openGraph: {
    type: 'website',
    url: 'https://sawimgym.com',
    title: 'Sawim Gym | Premium Fitness in Addis Ababa',
    description: 'Transform your body and life at Sawim Gym. Modern equipment, certified trainers, and affordable membership.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Sawim Gym',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sawim Gym | Premium Fitness',
    description: 'Transform your body and life at Sawim Gym',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=630&fit=crop'],
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0b0b0b" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%2322c55e'>💪</text></svg>" />
      </head>
      <body className="bg-dark-900 text-white">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BackToTop />
          <Toaster position="bottom-right" />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
