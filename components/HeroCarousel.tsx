'use client'

import { useCallback, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { HeroSlideItem, SiteSettingsData } from '@/sanity/lib/types'

interface HeroCarouselProps {
  slides: HeroSlideItem[]
  siteSettings: SiteSettingsData
  onOpenInquiry: () => void
}

export function HeroCarousel({ slides, siteSettings, onOpenInquiry }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef<number>(0)

  const safeSlides = slides.length > 0 ? slides : []
  const currentIndex = activeIndex < safeSlides.length ? activeIndex : 0
  const activeSlide = safeSlides[currentIndex]

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? safeSlides.length - 1 : prev - 1))
  }, [safeSlides.length])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === safeSlides.length - 1 ? 0 : prev + 1))
  }, [safeSlides.length])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
    touchDeltaX.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const currentX = e.touches[0]?.clientX ?? touchStartX.current
    touchDeltaX.current = currentX - touchStartX.current
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return
    if (Math.abs(touchDeltaX.current) > 42 && safeSlides.length > 1) {
      if (touchDeltaX.current < 0) {
        goNext()
      } else {
        goPrev()
      }
    }
    touchStartX.current = null
    touchDeltaX.current = 0
  }

  if (!activeSlide) return null

  const hoursSummary = siteSettings.businessHours
    .map((h) => `${h.day.replace('Sunday – Thursday', 'Sun–Thu').replace('Friday', 'Fri').replace('Saturday', 'Sat')}: ${h.hours.replace(':00 AM', ' AM').replace(':00 PM', ' PM')}`)
    .join(' • ')

  return (
    <section
      id="top"
      className="border-b border-[#D5E7E5] bg-gradient-to-b from-[#EAF4F3]/75 via-[#F7FAF9] to-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* v3 Airy Two-Column Editorial Split with v5 Bold Teal & Aqua Palette */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy (synced to active carousel slide) */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BBD6D4] bg-[#DFF5F4] px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-[#143739] uppercase">
              <span>Cottage Home Bakery • Mendota Heights</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl leading-[1.06] font-semibold text-[#162C2E] sm:text-5xl lg:text-[3.65rem]">
              {activeSlide.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3E5557] sm:text-[1.05rem]">
              {activeSlide.subheadline}
            </p>

            {/* Primary & Secondary CTAs (Deep Proof Teal + Aqua Underline — Zero Orange) */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#174447] px-7 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(23,68,71,0.55)] transition-colors hover:bg-[#0F3134] active:scale-[0.99]"
              >
                <span>{activeSlide.ctaLabel || 'Request a Custom Bake'}</span>
                <ArrowRight className="h-4 w-4 text-[#65DFDF]" />
              </button>

              <a
                href="#specialties"
                className="inline-flex min-h-[50px] items-center px-2 text-sm font-semibold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-8 transition-colors hover:text-[#0F3134]"
              >
                Browse the Menu
              </a>
            </div>

            {/* v3 Clean Inline Logistics Row */}
            <div className="mt-10 grid gap-4 border-t border-[#D5E7E5] pt-6 text-xs text-[#4C6567] sm:grid-cols-3">
              <div>
                <span className="block font-bold tracking-wider text-[#174447] uppercase">
                  Scheduled Pickup
                </span>
                <span className="mt-0.5 block leading-snug">
                  {siteSettings.pickupLocationLabel}
                </span>
              </div>
              <div>
                <span className="block font-bold tracking-wider text-[#174447] uppercase">
                  Hours
                </span>
                <span className="mt-0.5 block leading-snug">{hoursSummary}</span>
              </div>
              <div>
                <span className="block font-bold tracking-wider text-[#174447] uppercase">
                  Made to Order
                </span>
                <span className="mt-0.5 block leading-snug">
                  Custom quoted per bake (no walk-ins or shelf stock)
                </span>
              </div>
            </div>
          </div>

          {/* Right Swipeable Touch-Friendly Hero Carousel */}
          <div className="min-w-0 lg:col-span-6">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Proof Home Bakery creations"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="mx-auto w-full max-w-md lg:max-w-lg"
            >
              <div className="relative w-full overflow-hidden rounded-[2rem] border-2 border-[#CFE3E1] bg-white p-2.5 shadow-[0_24px_60px_-30px_rgba(22,44,46,0.3)] sm:p-3">
                {/* Sliding Image Track */}
                <div className="w-full overflow-hidden rounded-[1.5rem] bg-[#EAF4F3]">
                  <div
                    className="flex w-full transition-transform duration-500 ease-out"
                    style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                  >
                    {safeSlides.map((slide) => (
                      <div key={slide.id} className="w-full min-w-full shrink-0 basis-full">
                        <div className="aspect-square w-full overflow-hidden">
                          <img
                            src={slide.imageUrl}
                            alt={slide.alt}
                            className="block h-full w-full object-cover select-none"
                            draggable={false}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Carousel Controls Bar beneath photo (never obscures photo edges or baked-in labels!) */}
                <div className="mt-3 flex items-center justify-between gap-3 px-1.5 pb-1">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#162C2E]">
                      {activeSlide.alt}
                    </p>
                    <p className="text-[11px] text-[#4C6567]">
                      Slide {currentIndex + 1} of {safeSlides.length}
                      {safeSlides.length > 1 ? ' • Swipe or tap arrows' : ''}
                    </p>
                  </div>

                  {safeSlides.length > 1 && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous featured bake"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CFE3E1] bg-[#F7FAF9] text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next featured bake"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CFE3E1] bg-[#F7FAF9] text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Dot Indicators */}
              {safeSlides.length > 1 && (
                <div
                  className="mt-4 flex items-center justify-center gap-2"
                  role="tablist"
                  aria-label="Choose a hero slide"
                >
                  {safeSlides.map((slide, idx) => {
                    const isCurrent = idx === currentIndex
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 rounded-full transition-all ${
                          isCurrent
                            ? 'w-8 bg-[#174447]'
                            : 'w-2.5 bg-[#BBD6D4] hover:bg-[#65DFDF]'
                        }`}
                      />
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
