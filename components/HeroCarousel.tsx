'use client'

import { useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { HeroSlideItem, SiteSettingsData } from '@/sanity/lib/types'

interface HeroCarouselProps {
  slides: HeroSlideItem[]
  siteSettings: SiteSettingsData
  onOpenInquiry: () => void
}

export function HeroCarousel({
  slides,
  siteSettings,
  onOpenInquiry,
}: HeroCarouselProps) {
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

  const pickupArea = siteSettings.pickupLocationLabel.split('(')[0].trim()

  return (
    <section
      id="top"
      className="border-b border-[#E3EFEE] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Calm Editorial Copy */}
          <div className="min-w-0 lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
              {pickupArea} • Est. 2016
            </p>

            <h1 className="mt-4 font-serif text-4xl leading-[1.06] font-semibold text-[#162C2E] sm:text-5xl lg:text-[3.75rem]">
              {activeSlide.headline}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#476062] sm:text-[1.05rem]">
              {activeSlide.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#174447] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0F3134] active:scale-[0.99]"
              >
                <span>{activeSlide.ctaLabel || 'Request a Custom Bake'}</span>
                <ArrowRight className="h-4 w-4 text-[#65DFDF]" />
              </button>

              <a
                href="#specialties"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-8 transition-colors hover:text-[#0F3134]"
              >
                Explore the menu
              </a>
            </div>

            <p className="mt-7 text-xs text-[#60797B]">
              Pre-order local pickup only •{' '}
              <span className="font-semibold text-[#9E2A47]">Closed Saturdays</span>
            </p>
          </div>

          {/* Right Uncluttered Swipeable Photo Carousel */}
          <div className="min-w-0 lg:col-span-6">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Proof Home Bakery creations"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="mx-auto w-full max-w-md lg:max-w-[30rem]"
            >
              <div className="w-full overflow-hidden rounded-[1.75rem] bg-[#F2F8F7]">
                <div
                  className="flex w-full transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {safeSlides.map((slide, idx) => (
                    <div key={slide.id} className="w-full min-w-full shrink-0 basis-full">
                      <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                          src={slide.imageUrl}
                          alt={slide.alt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 480px"
                          className="object-cover select-none"
                          draggable={false}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quiet Single-Line Caption + Controls */}
              <div className="mt-3.5 flex items-center justify-between gap-4 px-1">
                <p className="truncate text-xs font-medium text-[#476062]">{activeSlide.alt}</p>

                {safeSlides.length > 1 && (
                  <div className="flex shrink-0 items-center gap-3">
                    <div
                      className="flex items-center gap-1.5"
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
                            className={`h-2 rounded-full transition-all ${
                              isCurrent
                                ? 'w-6 bg-[#174447]'
                                : 'w-2 bg-[#CFE3E1] hover:bg-[#65DFDF]'
                            }`}
                          />
                        )
                      })}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous featured bake"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5E7E5] text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next featured bake"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5E7E5] text-[#174447] transition-colors hover:bg-[#174447] hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
