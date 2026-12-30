'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MenuCategoryData } from '@/sanity/lib/types'

interface MenuShowcaseProps {
  categories: MenuCategoryData[]
  onInquireCategory: (categoryTitle: string, dietaryTag?: string, featuredItemName?: string) => void
}

export function MenuShowcase({ categories, onInquireCategory }: MenuShowcaseProps) {
  const [modalCategory, setModalCategory] = useState<MenuCategoryData | null>(null)
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const railRef = useRef<HTMLDivElement>(null)
  const isScrollableDesktop = categories.length > 4

  const updateScrollButtons = useCallback(() => {
    const el = railRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
  }, [])

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [updateScrollButtons, categories.length])

  useEffect(() => {
    if (!modalCategory) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalCategory(null)
      } else if (e.key === 'ArrowRight' && modalCategory.images.length > 1) {
        setModalPhotoIdx((prev) => (prev + 1) % modalCategory.images.length)
      } else if (e.key === 'ArrowLeft' && modalCategory.images.length > 1) {
        setModalPhotoIdx((prev) => (prev === 0 ? modalCategory.images.length - 1 : prev - 1))
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [modalCategory])

  const scrollRail = (direction: 'prev' | 'next') => {
    const el = railRef.current
    if (!el) return
    const step = Math.max(260, Math.round(el.clientWidth * 0.78))
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    })
  }

  const openCategoryDetail = (category: MenuCategoryData) => {
    setModalCategory(category)
    setModalPhotoIdx(0)
  }

  return (
    <section
      id="specialties"
      className="overflow-x-clip border-b border-[#E3EFEE] bg-[#F7FAF9] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Header + Quiet Scroll Arrows (Hidden on Desktop when <= 4 fit in 1 row) */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
              Baked Fresh to Order
            </p>
            <h2 className="mt-1.5 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
              Our Menu
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#476062]">
              Custom-quoted and adaptable for gluten-free, dairy-free, vegan, keto, or
              single-ingredient allergies. Tap any category to view photos and items.
            </p>
          </div>

          {categories.length > 1 && (
            <div
              className={`flex shrink-0 items-center gap-2 ${
                isScrollableDesktop ? '' : 'lg:hidden'
              }`}
            >
              <span className="mr-1 text-[11px] font-medium text-[#60797B]">Swipe</span>
              <button
                type="button"
                onClick={() => scrollRail('prev')}
                disabled={!canScrollLeft}
                aria-label="Scroll menu categories left"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E7E5] bg-white text-[#174447] transition-colors hover:bg-[#174447] hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#174447]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail('next')}
                disabled={!canScrollRight}
                aria-label="Scroll menu categories right"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E7E5] bg-white text-[#174447] transition-colors hover:bg-[#174447] hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#174447]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Responsive Hybrid: Horizontal Snap-Scroll Strip on Mobile/Tablet (with Peek) + Single 4-Col Row on Desktop */}
        <div
          ref={railRef}
          onScroll={updateScrollButtons}
          className={`no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:gap-6 sm:px-6 ${
            isScrollableDesktop
              ? 'lg:mx-0 lg:scroll-px-0 lg:px-0'
              : 'lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0'
          }`}
        >
          {categories.map((category) => {
            const cover = category.images[0]
            return (
              <article
                key={category.id}
                className={`group flex shrink-0 snap-start flex-col ${
                  isScrollableDesktop
                    ? 'w-[76vw] max-w-[288px] sm:w-[44vw] sm:max-w-[300px] lg:w-[272px]'
                    : 'w-[76vw] max-w-[288px] sm:w-[44vw] sm:max-w-[300px] lg:w-auto lg:max-w-none'
                }`}
              >
                <button
                  type="button"
                  onClick={() => openCategoryDetail(category)}
                  className="flex h-full w-full flex-col text-left focus-visible:rounded-2xl"
                  aria-label={`View gallery and featured bakes for ${category.title}`}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] bg-[#EAF4F3]">
                    {cover && (
                      <Image
                        src={cover.imageUrl}
                        alt={cover.alt}
                        fill
                        sizes={
                          isScrollableDesktop
                            ? '(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 272px'
                            : '(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 270px'
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  <div className="mt-3.5 flex flex-1 flex-col">
                    <h3 className="font-serif text-[1.4rem] leading-snug font-semibold text-[#162C2E] transition-colors group-hover:text-[#174447]">
                      {category.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#476062] sm:text-[13px]">
                      {category.shortDescription}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#174447]">
                      <span>View gallery &amp; request</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </article>
            )
          })}
        </div>
      </div>

      {/* Category Detail Modal — Mobile Bottom Sheet / Desktop Gallery with Tap-to-Prefill */}
      {modalCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0E2628]/70 p-0 backdrop-blur-xs sm:items-center sm:p-6"
          onClick={() => setModalCategory(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-[1.75rem] bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-[1.75rem]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#D5E7E5]" />
            </div>

            {/* Clean Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E3EFEE] bg-white px-5 py-4 sm:px-7">
              <div>
                <h3
                  id="category-modal-title"
                  className="font-serif text-2xl font-semibold text-[#162C2E] sm:text-3xl"
                >
                  {modalCategory.title}
                </h3>
                {modalCategory.dietaryTags.length > 0 && (
                  <p className="mt-1 text-xs font-medium text-[#476062]">
                    Available options: {modalCategory.dietaryTags.join(' • ')}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setModalCategory(null)}
                aria-label="Close category details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D5E7E5] text-[#162C2E] transition-colors hover:bg-[#174447] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <div className="grid gap-8 lg:grid-cols-12">
                {/* Left: Multi-Image Gallery Viewer */}
                <div className="lg:col-span-6">
                  {modalCategory.images[modalPhotoIdx] && (
                    <div>
                      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F2F8F7]">
                        <Image
                          src={modalCategory.images[modalPhotoIdx].imageUrl}
                          alt={modalCategory.images[modalPhotoIdx].alt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 420px"
                          className="object-cover"
                        />
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <p className="text-xs leading-snug text-[#476062]">
                          {modalCategory.images[modalPhotoIdx].caption ||
                            modalCategory.images[modalPhotoIdx].alt}
                        </p>

                        {modalCategory.images.length > 1 && (
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setModalPhotoIdx((prev) =>
                                  prev === 0 ? modalCategory.images.length - 1 : prev - 1,
                                )
                              }
                              aria-label="Previous photo"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5E7E5] text-[#174447] hover:bg-[#174447] hover:text-white"
                            >
                              <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setModalPhotoIdx(
                                  (prev) => (prev + 1) % modalCategory.images.length,
                                )
                              }
                              aria-label="Next photo"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5E7E5] text-[#174447] hover:bg-[#174447] hover:text-white"
                            >
                              <ChevronRight className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {modalCategory.images.length > 1 && (
                        <div className="mt-3.5 grid grid-cols-4 gap-2">
                          {modalCategory.images.map((img, idx) => {
                            const selected = idx === modalPhotoIdx
                            return (
                              <button
                                key={img.id}
                                type="button"
                                onClick={() => setModalPhotoIdx(idx)}
                                aria-pressed={selected}
                                className={`overflow-hidden rounded-xl border-2 p-0.5 transition-all ${
                                  selected
                                    ? 'border-[#174447]'
                                    : 'border-transparent opacity-70 hover:opacity-100'
                                }`}
                              >
                                <div className="relative aspect-square overflow-hidden rounded-lg bg-[#EAF4F3]">
                                  <Image
                                    src={img.imageUrl}
                                    alt={img.alt}
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                  />
                                </div>
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Right: Description + Tappable Featured Items */}
                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed text-[#476062]">
                    {modalCategory.shortDescription}
                  </p>

                  {modalCategory.featuredItems.length > 0 && (
                    <div className="mt-6">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-[11px] font-bold tracking-[0.2em] text-[#174447] uppercase">
                          Featured Bakes
                        </h4>
                        <span className="text-[11px] text-[#60797B]">Tap to pre-fill request</span>
                      </div>
                      <div className="mt-2 divide-y divide-[#E3EFEE] border-y border-[#E3EFEE]">
                        {modalCategory.featuredItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              const categoryTitle = modalCategory.title
                              setModalCategory(null)
                              onInquireCategory(categoryTitle, undefined, item.name)
                            }}
                            className="group/item block w-full py-3.5 text-left transition-colors hover:bg-[#F7FAF9]"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h5 className="font-serif text-lg font-semibold text-[#162C2E] group-hover/item:text-[#174447]">
                                {item.name}
                              </h5>
                              {item.priceNote && (
                                <span className="text-[11px] font-semibold text-[#476062]">
                                  {item.priceNote}
                                </span>
                              )}
                            </div>
                            {item.description && (
                              <p className="mt-1 text-xs leading-relaxed text-[#476062]">
                                {item.description}
                              </p>
                            )}
                            <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#174447]">
                              <span>Request this bake</span>
                              <ArrowRight className="h-3 w-3 transition-transform group-hover/item:translate-x-0.5" />
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Modal CTA */}
            <div className="shrink-0 border-t border-[#E3EFEE] bg-white px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-7">
              <button
                type="button"
                onClick={() => {
                  const title = modalCategory.title
                  setModalCategory(null)
                  onInquireCategory(title)
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#174447] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0F3134]"
              >
                <span>Request from {modalCategory.title}</span>
                <ArrowRight className="h-4 w-4 text-[#65DFDF]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
