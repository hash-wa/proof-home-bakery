import Image from 'next/image'
import { Clock, ExternalLink, MapPin, MessageCircle, Star } from 'lucide-react'
import { BAKERY_STATIC_INFO } from '@/sanity/lib/fallbackData'
import type { ReviewItem, SiteSettingsData } from '@/sanity/lib/types'

interface ReviewsAndPickupProps {
  reviews: ReviewItem[]
  siteSettings: SiteSettingsData
}

export function ReviewsAndPickup({ reviews, siteSettings }: ReviewsAndPickupProps) {
  return (
    <section
      id="story"
      className="border-t border-[#D5E7E5] bg-[#EAF4F3]/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Combined Trust Band Part 1: Editable About Hannah (with optional Baker Portrait) */}
        <div className="grid items-center gap-8 rounded-[2rem] border border-[#CFE3E1] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(22,44,46,0.22)] sm:p-9 lg:grid-cols-12">
          <div className={siteSettings.bakerPortraitUrl ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
              Meet the Baker • {BAKERY_STATIC_INFO.owner}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#162C2E] sm:text-4xl">
              {siteSettings.aboutHeading}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#3E5557] sm:text-base">
              {siteSettings.aboutBody}
            </p>

            <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[#E2EFEE] pt-5 sm:max-w-md">
              <div>
                <dt className="text-[11px] font-semibold text-[#4C6567] uppercase">Since</dt>
                <dd className="mt-0.5 font-serif text-2xl font-bold text-[#174447]">
                  {BAKERY_STATIC_INFO.established}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold text-[#4C6567] uppercase">Tradition</dt>
                <dd className="mt-0.5 font-serif text-2xl font-bold text-[#174447]">3rd Gen</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold text-[#4C6567] uppercase">Kitchen</dt>
                <dd className="mt-0.5 font-serif text-2xl font-bold text-[#174447]">100% Scratch</dd>
              </div>
            </dl>
          </div>

          <div className={siteSettings.bakerPortraitUrl ? 'lg:col-span-5' : 'lg:col-span-4'}>
            {siteSettings.bakerPortraitUrl ? (
              <figure className="mx-auto max-w-xs overflow-hidden rounded-[1.5rem] border-2 border-[#CFE3E1] bg-[#F7FAF9] p-2">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src={siteSettings.bakerPortraitUrl}
                    alt={siteSettings.bakerPortraitAlt || 'Hannah Hofrichter of Proof Home Bakery'}
                    fill
                    sizes="(max-width: 1024px) 80vw, 320px"
                    className="object-cover"
                  />
                </div>
              </figure>
            ) : (
              <div className="flex flex-col items-center rounded-[1.5rem] border border-[#CFE3E1] bg-[#F7FAF9] p-6 text-center">
                <div className="relative h-24 w-24 overflow-hidden rounded-2xl ring-2 ring-[#65DFDF]">
                  <Image
                    src={BAKERY_STATIC_INFO.logoUrl}
                    alt="Proof Home Bakery official logo"
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 font-serif text-xl font-semibold italic text-[#162C2E]">
                  &ldquo;Everyone deserves a seat at the table—and a real, delicious slice baked
                  just for them.&rdquo;
                </p>
                <p className="mt-2 text-xs font-bold tracking-wider text-[#174447] uppercase">
                  — {BAKERY_STATIC_INFO.owner}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Combined Trust Band Part 2: Curated Google & Facebook Neighbor Reviews */}
        <div id="reviews" className="mt-12 scroll-mt-28">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                Word of Mouth in Mendota Heights
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-[#162C2E] sm:text-4xl">
                What Neighbors Are Saying
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {siteSettings.googleReviewsUrl && (
                <a
                  href={siteSettings.googleReviewsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#BBD6D4] bg-white px-4 text-xs font-bold text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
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
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#BBD6D4] bg-white px-4 text-xs font-bold text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
                >
                  <span>Facebook Reviews</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          {reviews.length > 0 && (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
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
        </div>

        {/* Combined Trust Band Part 3: Mendota Heights Pickup, Hours & Maps Card */}
        <div
          id="pickup-hours"
          className="mt-10 scroll-mt-24 rounded-[2rem] border border-[#BBD6D4] bg-[#1C4A4D] p-6 text-white shadow-[0_24px_56px_-30px_rgba(20,51,54,0.5)] sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65DFDF]/20 px-3 py-1 text-[11px] font-bold tracking-wider text-[#65DFDF] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                Scheduled Local Pickup
              </span>

              <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
                Mendota Heights Pickup &amp; Hours
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#D2E8E7] sm:text-base">
                <strong className="font-semibold text-white">
                  {siteSettings.pickupLocationLabel}
                </strong>{' '}
                — By pre-order and scheduled pickup only (no walk-ins or shipping).
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {siteSettings.googleMapsUrl && (
                  <a
                    href={siteSettings.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#65DFDF] px-5 text-xs font-bold text-[#0E2628] transition-colors hover:bg-[#88EFEF]"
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
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <Star className="h-4 w-4 text-[#65DFDF]" />
                    <span>Read Google Reviews</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {siteSettings.facebookReviewsUrl && (
                  <a
                    href={siteSettings.facebookReviewsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-xs font-bold text-white transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4 text-[#65DFDF]" />
                    <span>Facebook Reviews</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-[#143336] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Clock className="h-4 w-4 text-[#65DFDF]" />
                  <span>Weekly Hours</span>
                </div>

                <dl className="mt-3.5 space-y-2 text-sm">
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
