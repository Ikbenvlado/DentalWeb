import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'DentaCare Klinika – Moderná zubná starostlivosť v Bratislave',
  description:
    'Profesionálna zubná ambulancia v Bratislave. Preventívne prehliadky, dentálna hygiena, bielenie zubov, implantáty a ortodontica. Online objednávanie 24/7.',
  keywords:
    'zubná ambulancia, zubný lekár Bratislava, dentálna hygiena, implantáty, bielenie zubov, ortodontica, objednanie online',
  authors: [{ name: 'DentaCare Klinika' }],
  openGraph: {
    title: 'DentaCare Klinika – Moderná zubná starostlivosť v Bratislave',
    description:
      'Profesionálna zubná ambulancia v Bratislave. Online objednávanie, skúsení lekári, najmodernejšie vybavenie.',
    type: 'website',
    locale: 'sk_SK',
    siteName: 'DentaCare Klinika',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk" className={inter.variable}>
      <body className="antialiased text-gray-900 bg-white">
        {children}
      </body>
    </html>
  )
}
