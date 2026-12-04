import { ArrowDownRight, Clock, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { BUSINESS_INFO } from '../data/bakeryData'

interface HeroProps {
  onOpenInquiry: () => void
}

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 rounded-full border border-[#E3D5C1] bg-[#FFFDF9] px-3 py-1.5 text-[11px] font-semibold text-[#5C4638] shadow-xs sm:gap-2 sm:px-3.5 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C68B39]" />
              <span>One-Woman Cottage Bakery</span>
              <span className="text-[#D4BFA3]" aria-hidden="true">
                •
              </span>
              <span className="text-[#B65A3A]">Mendota Heights, MN</span>
            </div>

            <h1 className="mt-5 font-serif text-[2.25rem] leading-[1.12] font-semibold text-[#2F2018] sm:text-5xl lg:text-[3.35rem]">
              Bespoke bakes, crafted{' '}
              <span className="italic font-normal text-[#B65A3A]">from scratch</span> for your
              exact table.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4638] sm:text-[1.075rem]">
              Traditional family-recipe challah, soft sandwich breads, custom celebration cakes,
              scones, muffins, baked donuts, and thoughtfully adapted allergy-friendly treats—baked
              fresh to order by Hannah Hofrichter and never sitting on a shelf.
            </p>

            {/* Primary & Secondary Thumb-Friendly CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#inquire"
                onClick={onOpenInquiry}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#B65A3A] px-7 py-3 text-base font-semibold text-[#FFFDF9] shadow-[0_10px_24px_-10px_rgba(182,90,58,0.65)] transition-all hover:bg-[#97462A] active:scale-[0.99]"
              >
                Request a Custom Bake
              </a>

              <a
                href="#specialties"
                className="inline-flex min-h-[50px] items-center justify-center gap-1.5 rounded-full border border-[#D8C5AB] bg-[#FFFDF9] px-6 py-3 text-base font-semibold text-[#2F2018] transition-colors hover:border-[#B65A3A]/50 hover:bg-[#F3EAD9]"
              >
                Explore Specialties
                <ArrowDownRight className="h-4 w-4 text-[#B65A3A]" />
              </a>
            </div>

            {/* Direct Text / Social Message CTA */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5C4638]">
              <a
                href="#inquire"
                onClick={onOpenInquiry}
                className="inline-flex items-center gap-1.5 font-semibold text-[#2F2018] underline decoration-[#C68B39] decoration-2 underline-offset-4 transition-colors hover:text-[#B65A3A]"
              >
                <MessageCircle className="h-4 w-4 text-[#B65A3A]" />
                Text or Message to Inquire
              </a>
              <span className="text-[#6F5A4B]">
                Every bake is custom-quoted—no shopping cart.
              </span>
            </div>

            {/* Quick Logistics Strip */}
            <div className="mt-8 grid gap-3 rounded-2xl border border-[#E3D5C1] bg-[#FFFDF9]/90 p-4 shadow-[0_10px_28px_-20px_rgba(47,32,24,0.2)] sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6E9D2] text-[#B65A3A]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="text-sm leading-snug">
                  <p className="font-semibold text-[#2F2018]">Local Pickup Only</p>
                  <p className="mt-0.5 text-[#5C4638]">
                    {BUSINESS_INFO.streetAddress}, {BUSINESS_INFO.cityState}
                  </p>
                  <p className="text-xs text-[#6F5A4B]">No delivery • Home cottage bakery</p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#E3D5C1]/70 pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E9F0EC] text-[#4B6A5B]">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="text-sm leading-snug">
                  <p className="font-semibold text-[#2F2018]">Pickup &amp; Inquiry Hours</p>
                  <p className="mt-0.5 text-[#5C4638]">Sun–Thu: 10 AM – 10 PM</p>
                  <p className="text-xs text-[#5C4638]">
                    Fri: 10 AM – 4 PM •{' '}
                    <span className="font-semibold text-[#B65A3A]">Closed Saturdays</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Photography Column — Matted Square Card preserves real bakery image cleanly */}
          <div className="lg:col-span-6">
            <figure className="mx-auto max-w-md lg:max-w-none">
              <div className="rounded-[1.75rem] border border-[#E3D5C1] bg-[#FFFDF9] p-2.5 shadow-[0_24px_60px_-28px_rgba(47,32,24,0.34)] sm:p-3.5">
                <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-[#F3EAD9]">
                  <img
                    src="/images/honey-zaatar-chellah.jpg"
                    alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3 text-sm">
                  <div>
                    <p className="font-serif text-base font-semibold text-[#2F2018]">
                      Honey Za&rsquo;atar Challah
                    </p>
                    <p className="text-xs text-[#6F5A4B]">
                      Hand-braided family recipe, baked to order in Mendota Heights
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F6E9D2] px-3 py-1 text-xs font-semibold text-[#8E5918]">
                    Est. 2016
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
