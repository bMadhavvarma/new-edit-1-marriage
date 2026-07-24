import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter, Noto_Serif_Telugu } from 'next/font/google';
 import'./globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const notoTelugu = Noto_Serif_Telugu({
  subsets: ['telugu'],
  variable: '--font-noto-telugu',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'హారిత ♡ వేణుగోపాల్ | Telugu Wedding Invitation',
  description:
    'శ్రీ వేంకటేశ్వర స్వామి వారి ఆశీస్సులతో — With the blessings of Lord Venkateswara, join us to celebrate the wedding of Haritha & Venugopal Reddy on 15 August 2026.',
  generator: 'v0.app',
  openGraph: {
    title: 'హారిత ♡ వేణుగోపాల్ — Wedding Invitation',
    description:
      'With the blessings of Lord Venkateswara, join us for the wedding of Haritha & Venugopal Reddy on 15 August 2026.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fffdf7',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${notoTelugu.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fnewedit17009back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></body>
    </html>
  )
}
