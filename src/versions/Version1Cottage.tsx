import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { DietarySpotlight } from '../components/DietarySpotlight'
import { SpecialtiesShowcase } from '../components/SpecialtiesShowcase'
import { FromHannahsOven } from '../components/FromHannahsOven'
import { HannahStory } from '../components/HannahStory'
import { InquiryForm, type PreselectionPayload } from '../components/InquiryForm'
import { OrderPolicies } from '../components/OrderPolicies'
import { Footer } from '../components/Footer'
import { MobileActionBar } from '../components/MobileActionBar'
import { HOW_IT_WORKS_STEPS, type DietaryOption, type ItemTypeOption } from '../data/bakeryData'

export interface BakeryVersionProps {
  preselection: PreselectionPayload | null
  onOpenInquiry: () => void
  onOpenHours: () => void
  onInquireCategory: (item: ItemTypeOption, dietary?: DietaryOption) => void
  onSelectDietary: (dietary: DietaryOption) => void
}

export function Version1Cottage({
  preselection,
  onOpenInquiry,
  onOpenHours,
  onInquireCategory,
  onSelectDietary,
}: BakeryVersionProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF5EC] text-[#2B1D15]">
      <Header onOpenInquiry={onOpenInquiry} />

      <main id="main-content" className="flex-1">
        <Hero onOpenInquiry={onOpenInquiry} />
        <DietarySpotlight onSelectDietary={onSelectDietary} />
        <SpecialtiesShowcase onInquireCategory={onInquireCategory} />
        <FromHannahsOven onInquireTreat={onInquireCategory} />
        <HannahStory />

        {/* UX Clarity Strip: 3 Simple Steps Before the Custom Inquiry Form */}
        <section
          aria-label="How custom ordering works"
          className="border-b border-[#E3D5C1] bg-[#F3EAD9]/60 py-10 sm:py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-semibold tracking-wider text-[#B25434] uppercase">
              Simple, Made-to-Order Process
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E3D5C1] bg-[#FFFDF9] p-4 shadow-2xs"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6E9D2] font-serif text-base font-semibold text-[#B25434]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#2B1D15]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#533E31]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <InquiryForm preselection={preselection} theme="v1" />
        <OrderPolicies />
      </main>

      <Footer />
      <MobileActionBar onRequestBake={onOpenInquiry} onViewHours={onOpenHours} />
    </div>
  )
}
