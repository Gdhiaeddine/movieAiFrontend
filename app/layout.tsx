import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'MovieAI — AI-Powered Movie Recommendations',
  description:
    'Enter a movie you love and let our machine learning model instantly recommend similar films. A premium, cinematic AI recommendation experience.',
  generator: 'v0.app',
  applicationName: 'MovieAI',
  manifest: '/manifest.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#050816',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
