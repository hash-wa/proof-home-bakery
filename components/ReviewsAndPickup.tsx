import { Clock, ExternalLink, MapPin, MessageCircle, Star } from 'lucide-react'
import type { ReviewItem, SiteSettingsData } from '@/sanity/lib/types'

interface ReviewsAndPickupProps {
  reviews: ReviewItem[]
  siteSettings: SiteSettingsData
}

export function ReviewsAndPickup({ reviews, siteSettings }: ReviewsAndPickupProps) {
  return (
    <section
      id="reviews"
      className="border-t border-[#D5E7E5] bg-[#EAF4F3]/75 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
            Loved in Mendota Heights
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
            Neighbor Reviews &amp; Local Pickup
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3E5557] sm:text-base">
            Proof Home Bakery has grown since 2016 through local word-of-mouth across Mendota
            Heights and the Twin Cities.
          </p>
        </div>

        {/* Curated Reviews Grid */}
        {reviews.length > 0 && (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((rev) => {
              const clampedRating = Math.min(5, Math.max(1, Math.round(rev.rating || 5)))
              return (
                <article
                  key={rev.id}
                  className="flex flex-col rounded-[1.5rem] border border-[#CFE3E1] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(22,44,46,0.28)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-[#174447]"
                      aria-label={`${clampedRating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < clampedRating
                              ? 'fill-[#174447] text-[#174447]'
                              : 'text-[#CFE3E1]'
                          }`}
                        />
                      ))}
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        rev.source === 'Google'
                          ? 'bg-[#DFF5F4] text-[#143739]'
                          : 'bg-[#174447] text-[#EAF4F3]'
                      }`}
                    >
                      {rev.source}
                    </span>
                  </div>

                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#2F4749]">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>

                  <footer className="mt-4 border-t border-[#E6F1F0] pt-3 text-xs font-bold text-[#162C2E]">
                    — {rev.reviewerName}
                  </footer>
                </article>
              )
            })}
          </div>
        )}

        {/* Pickup Location, Hours & Google Maps / Reviews Card */}
        <div
          id="pickup-hours"
          className="mt-10 scroll-mt-32 rounded-[2rem] border border-[#BBD6D4] bg-[#1C4A4D] p-6 text-white shadow-[0_24px_56px_-30px_rgba(20,51,54,0.5)] sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Pickup Details + Map & Review Links */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65DFDF]/20 px-3 py-1 text-[11px] font-bold tracking-wider text-[#65DFDF] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Scheduled Local Pickup
              </span>

              <h3 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Mendota Heights Pickup &amp; Reviews
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#D2E8E7] sm:text-base">
                <strong className="font-semibold text-white">
                  {siteSettings.pickupLocationLabel}
                </strong>{' '}
                — By pre-order and scheduled pickup only (no delivery or walk-ins).
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {siteSettings.googleMapsUrl && (
                  <a
                    href={siteSettings.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#65DFDF] px-5 text-xs font-bold text-[#0E2628] transition-colors hover:bg-[#88EFEF]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Open Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {siteSettings.googleReviewsUrl && (
                  <a
                    href={siteSettings.googleReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <Star className="h-4 w-4 text-[#65DFDF]" />
                    <span>Google Reviews</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {siteSettings.facebookReviewsUrl && (
                  <a
                    href={siteSettings.facebookReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4 text-[#65DFDF]" />
                    <span>Facebook Reviews</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Hours Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#143336] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Clock className="h-4 w-4 text-[#65DFDF]" />
                  <span>Pickup &amp; Inquiry Hours</span>
                </div>

                <dl className="mt-4 space-y-2 text-sm">
                  {siteSettings.businessHours.map((row) => {
                    const isClosed = row.hours.toLowerCase().includes('closed')
                    return (
                      <div
                        key={row.day}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/8 px-3.5 py-2.5"
                      >
                        <dt className="font-medium text-[#D2E8E7]">{row.day}</dt>
                        <dd
                          className={`font-bold ${
                            isClosed ? 'text-[#F5B0C0]' : 'text-[#65DFDF]'
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
