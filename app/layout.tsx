import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Proof Home Bakery | Custom & Allergy-Friendly Baked Goods in Mendota Heights, MN',
  description:
    'Proof Home Bakery by Hannah Hofrichter in Mendota Heights, MN (est. 2016). Scratch-made challah, custom celebration cakes, scones, muffins, baked donuts, and custom gluten-free, dairy-free, vegan, keto, and allergy-friendly bakes made fresh to order for scheduled pickup.',
  icons: {
    icon: '/images/proof-logo.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Proof Home Bakery',
    title: 'Proof Home Bakery | Custom & Allergy-Friendly Baked Goods in Mendota Heights, MN',
    description:
      'One-woman bespoke cottage bakery in Mendota Heights, MN. Traditional challah, celebration cakes, scones, donuts, and custom gluten-free & allergy-adapted bakes made fresh to order.',
    images: [
      {
        url: '/images/honey-zaatar-chellah.jpg',
        alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Proof Home Bakery | Custom & Allergy-Friendly Baked Goods in Mendota Heights, MN',
    description:
      'Bespoke scratch-made challah, cakes, pastries, and allergy-friendly bakes made to order by Hannah Hofrichter in Mendota Heights, MN.',
    images: ['/images/honey-zaatar-chellah.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: '#174447',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-[#F7FAF9] font-sans text-[#162C2E] antialiased selection:bg-[#65DFDF]/45 selection:text-[#0E2628]">
        {children}
      </body>
    </html>
  )
}
