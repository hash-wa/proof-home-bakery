import { ArrowRight, Flame } from 'lucide-react'
import { FROM_HANNAHS_OVEN, type ItemTypeOption } from '../data/bakeryData'

interface FromHannahsOvenProps {
  onInquireTreat: (item: ItemTypeOption) => void
}

export function FromHannahsOven({ onInquireTreat }: FromHannahsOvenProps) {
  return (
    <section
      aria-labelledby="from-hannahs-oven-heading"
      className="border-t border-[#E3D5C1] bg-[#F3EAD9]/55 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#B25434] uppercase">
              <Flame className="h-3.5 w-3.5" />
              <span>Recent Small-Batch Bakes</span>
            </p>
            <h2
              id="from-hannahs-oven-heading"
              className="mt-1 font-serif text-2xl leading-tight font-semibold text-[#2B1D15] sm:text-3xl"
            >
              From Hannah&rsquo;s Oven
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onInquireTreat('Scones / Muffins / Donuts')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#B25434] transition-colors hover:text-[#934227] sm:self-auto"
          >
            <span>Request morning pastries &amp; treats</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Compact 3-Photo Responsive Strip */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {FROM_HANNAHS_OVEN.map((bake) => (
            <figure
              key={bake.id}
              className="group overflow-hidden rounded-[1.5rem] border border-[#E3D5C1] bg-[#FFFDF9] p-2.5 shadow-[0_12px_28px_-22px_rgba(43,29,21,0.3)] transition-shadow hover:shadow-[0_16px_34px_-22px_rgba(43,29,21,0.36)]"
            >
              <div className="aspect-square w-full overflow-hidden rounded-[1rem] border border-[#EFE3D2] bg-[#FAF5EC]">
                <img
                  src={bake.src}
                  alt={bake.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-1.5 pb-1 pt-3">
                <p className="font-serif text-base font-semibold text-[#2B1D15]">{bake.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#6F5A4B]">{bake.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
