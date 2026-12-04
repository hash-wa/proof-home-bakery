import { Check, HeartHandshake, ArrowRight } from 'lucide-react'
import { DIETARY_HIGHLIGHTS, type DietaryOption } from '../data/bakeryData'

interface DietarySpotlightProps {
  onSelectDietary: (option: DietaryOption) => void
}

export function DietarySpotlight({ onSelectDietary }: DietarySpotlightProps) {
  return (
    <section
      id="dietary"
      className="relative border-y border-[#E3D5C1] bg-[#F3EAD9]/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photo Column */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <figure className="mx-auto max-w-md lg:max-w-none">
              <div className="rounded-[1.75rem] border border-[#DFCBB0] bg-[#FFFDF9] p-2.5 shadow-[0_20px_48px_-26px_rgba(47,32,24,0.28)] sm:p-3.5">
                <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-[#FAF5EC]">
                  <img
                    src="/images/sufganiyot-sans-gluten.jpg"
                    alt="Gluten-Free Sufganiyot jelly donuts"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-3">
                  <p className="font-serif text-base font-semibold text-[#2B1D15]">
                    Gluten-Free Sufganiyot
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#533E31]">
                    Holiday favorites adapted from scratch—tender, light, and powdered-sugar dusted
                    without wheat flour.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectDietary('Gluten-Free')}
                    className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#3F5D4F] bg-[#E8F0EB] px-4 py-2 text-xs font-semibold text-[#233A2F] transition-colors hover:bg-[#3F5D4F] hover:text-[#FFFDF9]"
                  >
                    <span>Inquire About Gluten-Free Bakes</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Dietary Spotlight Content */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E9F0EC] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#3B594B] uppercase">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Our Core Specialty</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#2F2018] sm:text-4xl">
              Every dietary need welcomed—
              <span className="italic font-normal text-[#B65A3A]">never an afterthought.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#5C4638]">
              Food allergies and specialty diets shouldn&rsquo;t mean settling for dry, chalky
              substitutes—or watching everyone else enjoy dessert. Hannah adapts every recipe—even
              tricky holiday classics like gluten-free sufganiyot—to match your exact palate and
              ingredient list without sacrificing tenderness or flavor.
            </p>

            {/* Dietary Badges / Cards */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {DIETARY_HIGHLIGHTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectDietary(item.formOption)}
                  className="group flex items-start gap-3 rounded-2xl border border-[#E3D5C1] bg-[#FFFDF9] p-4 text-left shadow-2xs transition-all hover:border-[#B65A3A]/60 hover:bg-[#FFFDF9] hover:shadow-sm active:scale-[0.99]"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E9F0EC] text-[#4B6A5B] transition-colors group-hover:bg-[#B65A3A] group-hover:text-[#FFFDF9]">
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-sans text-[15px] font-bold text-[#2F2018]">
                        {item.title}
                      </h3>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B65A3A] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C4638]">{item.shortNote}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DFCBB0] bg-[#FAF5EC] px-4 py-3.5 text-sm">
              <p className="text-[#533E31]">
                <strong className="font-semibold text-[#2B1D15]">Tip:</strong> Tap any dietary card
                above to pre-select it in the custom bake form below.
              </p>
              <button
                type="button"
                onClick={() => onSelectDietary('Gluten-Free')}
                className="inline-flex items-center gap-1 font-semibold text-[#B25434] hover:text-[#934227]"
              >
                Ask about your ingredients
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
