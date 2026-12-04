import { useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { DietarySpotlight } from './components/DietarySpotlight'
import { SpecialtiesShowcase } from './components/SpecialtiesShowcase'
import { FromHannahsOven } from './components/FromHannahsOven'
import { HannahStory } from './components/HannahStory'
import { InquiryForm, type PreselectionPayload } from './components/InquiryForm'
import { OrderPolicies } from './components/OrderPolicies'
import { Footer } from './components/Footer'
import { MobileActionBar } from './components/MobileActionBar'
import type { DietaryOption, ItemTypeOption } from './data/bakeryData'

export function App() {
  const [preselection, setPreselection] = useState<PreselectionPayload | null>(null)

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const scrollToInquiry = useCallback(() => {
    scrollToSection('inquire')
  }, [scrollToSection])

  const scrollToHours = useCallback(() => {
    scrollToSection('pickup-hours')
  }, [scrollToSection])

  const handleInquireCategory = useCallback(
    (item: ItemTypeOption, dietary?: DietaryOption) => {
      setPreselection({ item, dietary, nonce: Date.now() })
      scrollToInquiry()
    },
    [scrollToInquiry],
  )

  const handleSelectDietary = useCallback(
    (dietary: DietaryOption) => {
      setPreselection({ dietary, nonce: Date.now() })
      scrollToInquiry()
    },
    [scrollToInquiry],
  )

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#2B1D15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FAF5EC]"
      >
        Skip to content
      </a>

      <Header onOpenInquiry={scrollToInquiry} />

      <main id="main-content" className="flex-1">
        <Hero onOpenInquiry={scrollToInquiry} />
        <DietarySpotlight onSelectDietary={handleSelectDietary} />
        <SpecialtiesShowcase onInquireCategory={handleInquireCategory} />
        <FromHannahsOven onInquireTreat={handleInquireCategory} />
        <HannahStory />
        <InquiryForm preselection={preselection} />
        <OrderPolicies />
      </main>

      <Footer />

      <MobileActionBar onRequestBake={scrollToInquiry} onViewHours={scrollToHours} />
    </div>
  )
}

export default App
