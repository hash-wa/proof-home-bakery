'use client'

import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Cake,
  ChevronLeft,
  ChevronRight,
  Cookie,
  Images,
  Sparkles,
  Wheat,
  X,
} from 'lucide-react'
import type { MenuCategoryData } from '@/sanity/lib/types'

interface MenuShowcaseProps {
  categories: MenuCategoryData[]
  onInquireCategory: (categoryTitle: string, dietaryTag?: string) => void
}

function CategoryIcon({ title }: { title: string }) {
  const lower = title.toLowerCase()
  if (lower.includes('cake')) return <Cake className="h-4 w-4 stroke-[1.7]" />
  if (lower.includes('scone') || lower.includes('muffin') || lower.includes('donut') || lower.includes('pastr')) {
    return <Cookie className="h-4 w-4 stroke-[1.7]" />
  }
  if (lower.includes('gluten') || lower.includes('allergy') || lower.includes('bespoke')) {
    return <Sparkles className="h-4 w-4 stroke-[1.7]" />
  }
  return <Wheat className="h-4 w-4 stroke-[1.7]" />
}

export function MenuShowcase({ categories, onInquireCategory }: MenuShowcaseProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all')
  const [modalCategory, setModalCategory] = useState<MenuCategoryData | null>(null)
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0)

  // Close detail modal on Escape and lock body scroll cleanly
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

  const openCategoryDetail = (category: MenuCategoryData) => {
    setModalCategory(category)
    setModalPhotoIdx(0)
  }

  const visibleCategories =
    selectedFilter === 'all'
      ? categories
      : categories.filter((c) => c.slug === selectedFilter || c.id === selectedFilter)

  return (
    <section
      id="specialties"
      className="border-b border-[#D5E7E5] bg-[#F7FAF9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* v3 Centered Airy Menu Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
            Made Fresh to Order • Custom Quoted
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
            Our Menu
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4C6567] sm:text-base">
            Filter by category or tap any specialty card to open its full photo gallery and
            featured bake list.
          </p>
        </div>

        {/* v3 Clickable Icon Category Tabs (Styled in Bold v5 Deep Teal + Aqua) */}
        <div
          role="tablist"
          aria-label="Filter bakery menu categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            className={`inline-flex min-h-[46px] items-center gap-2 border-b-2 px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
              selectedFilter === 'all'
                ? 'border-[#174447] text-[#174447]'
                : 'border-transparent text-[#4C6567] hover:text-[#174447]'
            }`}
          >
            <Sparkles className="h-4 w-4 stroke-[1.7]" />
            <span>All Categories ({categories.length})</span>
          </button>

          {categories.map((cat) => {
            const isSelected = selectedFilter === cat.slug || selectedFilter === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilter(cat.slug || cat.id)}
                className={`inline-flex min-h-[46px] items-center gap-2 border-b-2 px-4 py-2 text-xs font-bold tracking-wide transition-colors ${
                  isSelected
                    ? 'border-[#174447] text-[#174447]'
                    : 'border-transparent text-[#4C6567] hover:text-[#174447]'
                }`}
              >
                <CategoryIcon title={cat.title} />
                <span>{cat.title}</span>
              </button>
            )
          })}
        </div>

        {/* Clickable Category Grid — Opens Full Multi-Photo Detail Modal */}
        <div
          className={`mt-10 grid gap-8 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-xl grid-cols-1'
              : 'sm:grid-cols-2 lg:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category) => {
            const cover = category.images[0]
            const photoCount = category.images.length
            return (
              <article
                key={category.id}
                className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-[#CFE3E1] bg-white p-4 shadow-[0_14px_34px_-24px_rgba(22,44,46,0.28)] transition-all hover:-translate-y-0.5 hover:border-[#174447]/45 hover:shadow-[0_20px_44px_-24px_rgba(22,44,46,0.34)] sm:p-5"
              >
                {/* Clickable Square Photo Trigger */}
                <button
                  type="button"
                  onClick={() => openCategoryDetail(category)}
                  className="relative block w-full text-left focus-visible:rounded-2xl"
                  aria-label={`Open photo gallery and featured bakes for ${category.title}`}
                >
                  <div className="aspect-square w-full overflow-hidden rounded-[1.25rem] border border-[#E2EFEE] bg-[#EAF4F3]">
                    {cover && (
                      <img
                        src={cover.imageUrl}
                        alt={cover.alt}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {/* Clean Photo Count Strip below image so baked-in labels never get overlapped */}
                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#174447]">
                      <Images className="h-3.5 w-3.5 text-[#174447]" />
                      {photoCount} {photoCount === 1 ? 'photo' : 'photos'} &amp;{' '}
                      {category.featuredItems.length}{' '}
                      {category.featuredItems.length === 1 ? 'featured bake' : 'featured bakes'}
                    </span>
                    <span className="font-bold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-4 group-hover:text-[#0F3134]">
                      Open Gallery →
                    </span>
                  </div>
                </button>

                {/* Dietary Tags */}
                {category.dietaryTags.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5 px-1">
                    {category.dietaryTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#DFF5F4] px-2.5 py-0.5 text-[11px] font-bold text-[#143739]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Title & Description */}
                <div className="flex flex-1 flex-col px-1 pt-3">
                  <h3 className="font-serif text-2xl font-semibold text-[#162C2E] sm:text-[1.75rem]">
                    <button
                      type="button"
                      onClick={() => openCategoryDetail(category)}
                      className="text-left transition-colors hover:text-[#174447]"
                    >
                      {category.title}
                    </button>
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#3E5557]">
                    {category.shortDescription}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => openCategoryDetail(category)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#174447] bg-[#F7FAF9] px-5 text-xs font-bold text-[#174447] transition-colors hover:bg-[#EAF4F3]"
                    >
                      <Images className="h-4 w-4" />
                      <span>View Gallery &amp; Items</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onInquireCategory(category.title)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#174447] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0F3134]"
                    >
                      <span>Inquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#65DFDF]" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Category Detail Gallery & Featured Items Modal */}
      {modalCategory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="category-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E2628]/75 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setModalCategory(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#CFE3E1] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#D5E7E5] bg-white/95 px-5 py-4 backdrop-blur-md sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {modalCategory.dietaryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#DFF5F4] px-2.5 py-0.5 text-[11px] font-bold text-[#143739]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3
                  id="category-modal-title"
                  className="mt-1.5 font-serif text-2xl font-semibold text-[#162C2E] sm:text-3xl"
                >
                  {modalCategory.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalCategory(null)}
                aria-label="Close category details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#CFE3E1] bg-[#F7FAF9] text-[#162C2E] transition-colors hover:bg-[#174447] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body: All Category Photos + Featured Items */}
            <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-12">
              {/* Left: Multi-Image Gallery Viewer */}
              <div className="lg:col-span-6">
                {modalCategory.images[modalPhotoIdx] && (
                  <div>
                    <div className="aspect-square w-full overflow-hidden rounded-2xl border border-[#D5E7E5] bg-[#EAF4F3]">
                      <img
                        src={modalCategory.images[modalPhotoIdx].imageUrl}
                        alt={modalCategory.images[modalPhotoIdx].alt}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <p className="text-xs leading-snug text-[#3E5557]">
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
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CFE3E1] bg-[#F7FAF9] text-[#174447] hover:bg-[#174447] hover:text-white"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setModalPhotoIdx((prev) => (prev + 1) % modalCategory.images.length)
                            }
                            aria-label="Next photo"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#CFE3E1] bg-[#F7FAF9] text-[#174447] hover:bg-[#174447] hover:text-white"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Thumbnails for ALL uploaded images in this category */}
                    {modalCategory.images.length > 1 && (
                      <div className="mt-4 grid grid-cols-4 gap-2">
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
                                  ? 'border-[#174447] ring-2 ring-[#65DFDF]'
                                  : 'border-[#D5E7E5] opacity-80 hover:opacity-100'
                              }`}
                            >
                              <div className="aspect-square overflow-hidden rounded-lg bg-[#EAF4F3]">
                                <img
                                  src={img.imageUrl}
                                  alt={img.alt}
                                  className="h-full w-full object-cover"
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

              {/* Right: Category Description + Featured Items List */}
              <div className="flex flex-col lg:col-span-6">
                <p className="text-sm leading-relaxed text-[#3E5557]">
                  {modalCategory.shortDescription}
                </p>

                {modalCategory.featuredItems.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-bold tracking-[0.18em] text-[#174447] uppercase">
                      Featured Bakes &amp; Ideas
                    </h4>
                    <div className="mt-3 space-y-3">
                      {modalCategory.featuredItems.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-2xl border border-[#D5E7E5] bg-[#F7FAF9] p-4"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="font-serif text-lg font-semibold text-[#162C2E]">
                              {item.name}
                            </h5>
                            {item.priceNote && (
                              <span className="rounded-full bg-[#DFF5F4] px-2.5 py-0.5 text-[11px] font-bold text-[#143739]">
                                {item.priceNote}
                              </span>
                            )}
                          </div>
                          {item.description && (
                            <p className="mt-1 text-xs leading-relaxed text-[#3E5557]">
                              {item.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const title = modalCategory.title
                      setModalCategory(null)
                      onInquireCategory(title)
                    }}
                    className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#174447] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0F3134]"
                  >
                    <span>Request from {modalCategory.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#65DFDF]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
