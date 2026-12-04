import { useCallback, useEffect, useState } from 'react'
import { DesignSwitcher } from './components/DesignSwitcher'
import type { PreselectionPayload } from './components/InquiryForm'
import type { DesignVersionId, DietaryOption, ItemTypeOption } from './data/bakeryData'
import { Version1Cottage } from './versions/Version1Cottage'
import { Version2Patisserie } from './versions/Version2Patisserie'
import { Version3NordicMinimal } from './versions/Version3NordicMinimal'
import { Version4EditorialLuxe } from './versions/Version4EditorialLuxe'
import { Version5AquaBotanical } from './versions/Version5AquaBotanical'

const VALID_VERSIONS: DesignVersionId[] = ['v1', 'v2', 'v3', 'v4', 'v5']

function readInitialVersion(): DesignVersionId {
  if (typeof window === 'undefined') return 'v1'
  const param = new URLSearchParams(window.location.search).get('v')?.toLowerCase().trim()
  if (!param) return 'v1'
  const normalized = (param.startsWith('v') ? param : `v${param}`) as DesignVersionId
  return VALID_VERSIONS.includes(normalized) ? normalized : 'v1'
}

export function App() {
  const [activeVersion, setActiveVersion] = useState<DesignVersionId>(readInitialVersion)
  const [preselection, setPreselection] = useState<PreselectionPayload | null>(null)

  const handleSelectVersion = useCallback((id: DesignVersionId) => {
    setActiveVersion(id)
    setPreselection(null)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('v', id.replace('v', ''))
      window.history.replaceState({}, '', url.toString())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  // Sync if browser back/forward changes query param
  useEffect(() => {
    const onPopState = () => setActiveVersion(readInitialVersion())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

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

  const sharedProps = {
    preselection,
    onOpenInquiry: scrollToInquiry,
    onOpenHours: scrollToHours,
    onInquireCategory: handleInquireCategory,
    onSelectDietary: handleSelectDietary,
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#1B1715] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {activeVersion === 'v1' && <Version1Cottage {...sharedProps} />}
      {activeVersion === 'v2' && <Version2Patisserie {...sharedProps} />}
      {activeVersion === 'v3' && <Version3NordicMinimal {...sharedProps} />}
      {activeVersion === 'v4' && <Version4EditorialLuxe {...sharedProps} />}
      {activeVersion === 'v5' && <Version5AquaBotanical {...sharedProps} />}

      <DesignSwitcher activeVersion={activeVersion} onSelectVersion={handleSelectVersion} />
    </>
  )
}

export default App
