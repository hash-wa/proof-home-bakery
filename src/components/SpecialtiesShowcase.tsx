import { useState } from 'react'
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import {
  SPECIALTY_CATEGORIES,
  type DietaryOption,
  type ItemTypeOption,
  type SpecialtyCategory,
} from '../data/bakeryData'

interface SpecialtiesShowcaseProps {
  onInquireCategory: (item: ItemTypeOption, dietary?: DietaryOption) => void
}

function SpecialtyCard({
  category,
  onInquireCategory,
}: {
  category: SpecialtyCategory
  onInquireCategory: (item: ItemTypeOption, dietary?: DietaryOption) => void
}) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0)

  const hasGallery = Boolean(category.gallery && category.gallery.length > 1)
  const activeImage =
    hasGallery && category.gallery ? category.gallery[activeGalleryIdx] : null

  const displaySrc = activeImage ? activeImage.src : category.image
  const displayAlt = activeImage ? activeImage.alt : category.imageAlt
  const displayCaption = activeImage ? activeImage.caption : category.imageCaption

  return (
    <article className="flex flex-col overflow-hidden rounded-[1.75rem] border border-[#E3D5C1] bg-[#FFFDF9] p-3.5 shadow-[0_14px_34px_-24px_rgba(47,32,24,0.28)] transition-shadow hover:shadow-[0_20px_42px_-24px_rgba(47,32,24,0.34)] sm:p-4">
      {/* Square Photo Frame — preserves 100% of real bakery photos without slicing badges */}
      <div className="aspect-square w-full overflow-hidden rounded-[1.25rem] border border-[#EFE3D2] bg-[#FAF5EC]">
        <img
          src={displaySrc}
          alt={displayAlt}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Secondary Gallery Thumbnails for Scones, Muffins & Baked Donuts */}
      {hasGallery && category.gallery && (
        <div
          className="mt-3 grid grid-cols-3 gap-2"
          role="group"
          aria-label="Preview pastries in this category"
        >
          {category.gallery.map((thumb, idx) => {
            const isSelected = idx === activeGalleryIdx
            return (
              <button
                key={thumb.src}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                aria-pressed={isSelected}
                className={`group overflow-hidden rounded-xl border p-1 text-left transition-all ${
                  isSelected
                    ? 'border-[#B65A3A] bg-[#FAF5EC] ring-1 ring-[#B65A3A]/30'
                    : 'border-[#E3D5C1] bg-[#FFFDF9] opacity-85 hover:opacity-100'
                }`}
              >
                <div className="aspect-square overflow-hidden rounded-lg bg-[#F3EAD9]">
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span
                  className={`mt-1 block truncate px-0.5 text-[11px] font-semibold ${
                    isSelected ? 'text-[#B65A3A]' : 'text-[#5C4638]'
                  }`}
                >
                  {thumb.caption}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-wider text-[#B65A3A] uppercase">
            {category.subtitle}
          </span>
          <span className="rounded-full bg-[#FAF5EC] px-2.5 py-0.5 text-[11px] font-medium text-[#6F5A4B] ring-1 ring-[#E3D5C1]">
            Custom Quoted
          </span>
        </div>

        <h3 className="mt-1.5 font-serif text-2xl leading-snug font-semibold text-[#2F2018]">
          {category.title}
        </h3>

        <p className="mt-2 text-xs italic text-[#6F5A4B]">Shown: {displayCaption}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#5C4638] sm:text-[15px]">
          {category.description}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-[#EFE3D2] pt-3.5 text-sm text-[#5C4638]">
          {category.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4B6A5B]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() =>
              onInquireCategory(category.preselectItem, category.preselectDietary)
            }
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#B65A3A] bg-[#FAF5EC] px-5 py-2.5 text-sm font-semibold text-[#B65A3A] transition-all hover:bg-[#B65A3A] hover:text-[#FFFDF9] active:scale-[0.99]"
          >
            <span>Inquire About This</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  )
}

export function SpecialtiesShowcase({ onInquireCategory }: SpecialtiesShowcaseProps) {
  return (
    <section id="specialties" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E3D5C1] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#8E5918] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#C68B39]" />
            <span>Menu &amp; Specialties</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#2F2018] sm:text-4xl">
            What comes out of Hannah&rsquo;s oven
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#5C4638]">
            Everything is baked fresh to order—there is no storefront case or &ldquo;Add to
            Cart&rdquo; checkout. Browse Hannah&rsquo;s favorite categories below and tap{' '}
            <strong className="font-semibold text-[#2F2018]">Inquire About This</strong> to
            pre-fill your custom bake request.
          </p>
        </div>

        {/* 2x2 Editorial Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {SPECIALTY_CATEGORIES.map((category) => (
            <SpecialtyCard
              key={category.id}
              category={category}
              onInquireCategory={onInquireCategory}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
