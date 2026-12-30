import { BakeryHomeClient } from '@/components/BakeryHomeClient'
import { BAKERY_STATIC_INFO } from '@/sanity/lib/fallbackData'
import { getBakeryContent } from '@/sanity/lib/getBakeryContent'
import type { BakeryPageContent, BusinessHourRow } from '@/sanity/lib/types'

// Short ISR revalidation (60s) + instant on-demand revalidation via /api/revalidate
export const revalidate = 60

const DAY_ORDER = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const

function to24Hour(raw: string): string | null {
  const match = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i)
  if (!match) return null
  let hour = Number(match[1])
  const minute = match[2] ?? '00'
  const meridiem = match[3].toUpperCase()
  if (meridiem === 'PM' && hour !== 12) hour += 12
  if (meridiem === 'AM' && hour === 12) hour = 0
  return `${String(hour).padStart(2, '0')}:${minute}`
}

function expandDays(label: string): string[] {
  const normalized = label.trim()
  const rangeParts = normalized.split(/\s*[–—-]\s*/)
  if (rangeParts.length === 2) {
    const startIdx = DAY_ORDER.findIndex((d) =>
      d.toLowerCase().startsWith(rangeParts[0].trim().toLowerCase().slice(0, 3)),
    )
    const endIdx = DAY_ORDER.findIndex((d) =>
      d.toLowerCase().startsWith(rangeParts[1].trim().toLowerCase().slice(0, 3)),
    )
    if (startIdx !== -1 && endIdx !== -1) {
      const days: string[] = []
      let idx = startIdx
      for (let i = 0; i < 7; i++) {
        days.push(DAY_ORDER[idx])
        if (idx === endIdx) break
        idx = (idx + 1) % 7
      }
      return days
    }
  }

  return DAY_ORDER.filter((d) => normalized.toLowerCase().includes(d.toLowerCase().slice(0, 3)))
}

function buildOpeningHoursSpecification(hoursList: BusinessHourRow[]) {
  const specs: Array<{
    '@type': 'OpeningHoursSpecification'
    dayOfWeek: string[]
    opens: string
    closes: string
  }> = []

  for (const row of hoursList) {
    if (!row.hours || row.hours.toLowerCase().includes('closed')) continue
    const timeParts = row.hours.split(/\s*[–—-]\s*/)
    if (timeParts.length !== 2) continue
    const opens = to24Hour(timeParts[0])
    const closes = to24Hour(timeParts[1])
    const dayOfWeek = expandDays(row.day)
    if (opens && closes && dayOfWeek.length > 0) {
      specs.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek,
        opens,
        closes,
      })
    }
  }

  return specs
}

function buildBakeryJsonLd(content: BakeryPageContent) {
  const siteOrigin = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ).replace(/\/+$/, '')

  const { siteSettings, reviews } = content
  const openingHoursSpecification = buildOpeningHoursSpecification(siteSettings.businessHours)

  const avgRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + Math.min(5, Math.max(1, r.rating || 5)), 0) /
            reviews.length
          ).toFixed(1),
        )
      : null

  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: BAKERY_STATIC_INFO.name,
    url: siteOrigin,
    image: `${siteOrigin}/images/honey-zaatar-chellah.jpg`,
    logo: `${siteOrigin}/images/proof-logo.png`,
    description: siteSettings.aboutBody,
    founder: {
      '@type': 'Person',
      name: BAKERY_STATIC_INFO.owner,
    },
    foundingDate: BAKERY_STATIC_INFO.established,
    priceRange: '$$',
    servesCuisine: [
      'Artisan Challah & Breads',
      'Custom Celebration Cakes',
      'Scones, Muffins & Baked Donuts',
      'Gluten-Free & Allergy-Friendly Bakery',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Mendota Heights',
      addressRegion: 'MN',
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'City',
      name: 'Mendota Heights, MN',
    },
    sameAs: [BAKERY_STATIC_INFO.facebookUrl, BAKERY_STATIC_INFO.instagramUrl],
    ...(siteSettings.googleMapsUrl ? { hasMap: siteSettings.googleMapsUrl } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(avgRating !== null
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: avgRating,
            reviewCount: reviews.length,
            bestRating: 5,
            worstRating: 1,
          },
          review: reviews.map((rev) => ({
            '@type': 'Review',
            author: {
              '@type': 'Person',
              name: rev.reviewerName,
            },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: Math.min(5, Math.max(1, Math.round(rev.rating || 5))),
              bestRating: 5,
            },
            reviewBody: rev.quote,
          })),
        }
      : {}),
  }
}

export default async function HomePage() {
  const content = await getBakeryContent()
  const jsonLd = buildBakeryJsonLd(content)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <BakeryHomeClient content={content} />
    </>
  )
}
