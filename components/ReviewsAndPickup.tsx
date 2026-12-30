import Image from 'next/image'
import { ExternalLink, Star } from 'lucide-react'
import { BAKERY_STATIC_INFO } from '@/sanity/lib/fallbackData'
import type { ReviewItem, SiteSettingsData } from '@/sanity/lib/types'

interface ReviewsAndPickupProps {
  reviews: ReviewItem[]
  siteSettings: SiteSettingsData
}

export function ReviewsAndPickup({ reviews, siteSettings }: ReviewsAndPickupProps) {
  return (
    <section id="story" className="border-b border-[#E3EFEE] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Borderless Editorial Story — Meet Hannah */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
              Meet the Baker • {BAKERY_STATIC_INFO.owner}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162C2E] sm:text-4xl">
              {siteSettings.aboutHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#476062] sm:text-base">
              {siteSettings.aboutBody}
            </p>
            <p className="mt-4 text-xs font-medium text-[#60797B]">
              Registered Minnesota Cottage Food Producer · Mendota Heights, MN
            </p>
          </div>

          <div className="lg:col-span-5">
            {siteSettings.bakerPortraitUrl ? (
              <div className="mx-auto max-w-xs overflow-hidden rounded-[1.5rem] bg-[#F2F8F7]">
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={siteSettings.bakerPortraitUrl}
                    alt={siteSettings.bakerPortraitAlt || 'Hannah Hofrichter of Proof Home Bakery'}
                    fill
                    sizes="(max-width: 1024px) 80vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : (
              <blockquote className="border-l-2 border-[#65DFDF] pl-6">
                <p className="font-serif text-2xl leading-snug font-medium italic text-[#162C2E]">
                  &ldquo;Everyone deserves a seat at the table—and a real, delicious slice baked
                  just for them.&rdquo;
                </p>
                <footer className="mt-3 text-xs font-semibold tracking-wider text-[#60797B] uppercase">
                  — {BAKERY_STATIC_INFO.owner}, Est. {BAKERY_STATIC_INFO.established}
                </footer>
              </blockquote>
            )}
          </div>
        </div>

        {/* Part 2: Quiet Hairline + Borderless Curated Neighbor Reviews */}
        {reviews.length > 0 && (
          <div id="reviews" className="mt-16 scroll-mt-24 border-t border-[#E3EFEE] pt-14">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
                  Word of Mouth
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#162C2E]">
                  What Neighbors Are Saying
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#174447]">
                {siteSettings.googleReviewsUrl && (
                  <a
                    href={siteSettings.googleReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-[#65DFDF] decoration-2 underline-offset-4 hover:text-[#0F3134]"
                  >
                    <span>Google Reviews</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {siteSettings.facebookReviewsUrl && (
                  <a
                    href={siteSettings.facebookReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-[#65DFDF] decoration-2 underline-offset-4 hover:text-[#0F3134]"
                  >
                    <span>Facebook Reviews</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-10">
              {reviews.map((rev) => {
                const clampedRating = Math.min(5, Math.max(1, Math.round(rev.rating || 5)))
                return (
                  <article key={rev.id} className="flex flex-col">
                    <div
                      className="flex items-center gap-0.5 text-[#174447]"
                      aria-label={`${clampedRating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < clampedRating
                              ? 'fill-[#174447] text-[#174447]'
                              : 'text-[#D5E7E5]'
                          }`}
                        />
                      ))}
                    </div>

                    <blockquote className="mt-3.5 flex-1 text-sm leading-relaxed text-[#354E50]">
                      &ldquo;{rev.quote}&rdquo;
                    </blockquote>

                    <footer className="mt-4 text-xs text-[#60797B]">
                      <span className="font-semibold text-[#162C2E]">{rev.reviewerName}</span>
                      {' · '}
                      <span>{rev.source}</span>
                      {rev.itemOrdered && (
                        <span className="mt-0.5 block text-[11px] text-[#60797B]">
                          Ordered {rev.itemOrdered}
                        </span>
                      )}
                    </footer>
                  </article>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
