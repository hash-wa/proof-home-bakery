import { Quote, Wheat } from 'lucide-react'
import { BUSINESS_INFO } from '../data/bakeryData'

export function HannahStory() {
  return (
    <section
      id="story"
      className="border-y border-[#E3D5C1] bg-[#FFFDF9] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F6E9D2] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#8E5918] uppercase">
              <Wheat className="h-3.5 w-3.5" />
              <span>About {BUSINESS_INFO.name}</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#2F2018] sm:text-4xl">
              From weekly family challah to Mendota Heights&rsquo; neighborhood cottage bakery
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C4638]">
              <p>
                For <strong className="font-semibold text-[#2F2018]">Hannah Hofrichter</strong>,
                baking has always meant gathering around the kitchen counter. She grew up braiding
                weekly challah alongside her mom and grandmother—learning early on how flour, warm
                yeast, and patience turn simple pantry staples into something people look forward to
                all week.
              </p>
              <p>
                In <strong className="font-semibold text-[#2F2018]">2016</strong>, Proof Home
                Bakery began organically right in Mendota Heights. What started as baking soft,
                scratch-made sandwich breads for her husband quickly spread down the block as
                neighbors asked for loaves of their own.
              </p>
              <p>
                Through local word-of-mouth, Hannah discovered where a one-woman home bakery could
                make the biggest difference: taking the time to thoughtfully fulfill{' '}
                <strong className="font-semibold text-[#2F2018]">
                  custom dietary and allergy-friendly requests
                </strong>
                . Today, whether it&rsquo;s a traditional braided loaf, a milestone celebration
                cake, or a holiday classic reimagined gluten-free, every bake is still mixed,
                proofed, and finished by Hannah&rsquo;s own hands.
              </p>
            </div>

            {/* Warm Pull Quote */}
            <blockquote className="mt-7 rounded-2xl border-l-4 border-[#B65A3A] bg-[#FAF5EC] p-5">
              <div className="flex items-start gap-3">
                <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#C68B39]" />
                <div>
                  <p className="font-serif text-lg leading-snug italic text-[#2F2018]">
                    &ldquo;Everyone deserves a seat at the table—and a real, delicious slice baked
                    with care just for them.&rdquo;
                  </p>
                  <footer className="mt-2 text-xs font-semibold tracking-wide text-[#6F5A4B] uppercase">
                    — Hannah Hofrichter, Founder &amp; Baker
                  </footer>
                </div>
              </div>
            </blockquote>

            {/* Milestones */}
            <dl className="mt-7 grid grid-cols-3 gap-3 border-t border-[#EFE3D2] pt-6 sm:gap-5">
              <div>
                <dt className="text-xs font-medium text-[#6F5A4B]">Established</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1D15]">2016</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6F5A4B]">Tradition</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1D15]">
                  3rd Gen
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#6F5A4B]">Kitchen</dt>
                <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1D15]">
                  100% Scratch
                </dd>
              </div>
            </dl>
          </div>

          {/* Photography Column — Paired Real Bakery Photos */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md space-y-4 lg:max-w-none">
              <figure className="rounded-[1.75rem] border border-[#E3D5C1] bg-[#FAF5EC] p-2.5 shadow-[0_20px_48px_-26px_rgba(47,32,24,0.28)] sm:p-3.5">
                <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-[#F3EAD9]">
                  <img
                    src="/images/baked-donuts.jpg"
                    alt="Homemade Baked Donuts"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-2 pb-1 pt-3">
                  <p className="font-serif text-base font-semibold text-[#2F2018]">
                    Fresh from the home oven
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C4638]">
                    Small-batch bakes made to order on Pamela Ln in Mendota Heights—never
                    mass-produced.
                  </p>
                </figcaption>
              </figure>

              {/* Companion Mini-Card highlighting Oat Bran Muffins */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E3D5C1] bg-[#FAF5EC] p-3">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E3D5C1] bg-[#FFFDF9]">
                  <img
                    src="/images/oat-bran-muffins.jpg"
                    alt="Wholesome Oat Bran Muffins"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wide text-[#B65A3A] uppercase">
                    Neighborhood Favorite
                  </p>
                  <p className="mt-0.5 font-serif text-base font-semibold text-[#2F2018]">
                    Wholesome Oat Bran Muffins
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-[#5C4638]">
                    Just one of the everyday bakes that sparked word-of-mouth orders across the
                    neighborhood.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
