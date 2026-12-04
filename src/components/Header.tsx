import { useState, useEffect } from 'react'
import { Menu, X, MapPin, Clock, MessageCircle } from 'lucide-react'
import { BUSINESS_INFO, NAV_LINKS } from '../data/bakeryData'

interface HeaderProps {
  onOpenInquiry: () => void
}

export function BakeryEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
      <path
        d="M20 31V10.5M20 14.5C17 14 14.5 11.8 14.5 9C17.2 9.4 19.4 11.6 20 14.5ZM20 14.5C23 14 25.5 11.8 25.5 9C22.8 9.4 20.6 11.6 20 14.5ZM20 20C16.7 19.5 14 17 14 14C16.9 14.4 19.4 17 20 20ZM20 20C23.3 19.5 26 17 26 14C23.1 14.4 20.6 17 20 20ZM20 25.5C17 25 14.5 22.8 14.5 19.8C17.2 20.2 19.4 22.5 20 25.5ZM20 25.5C23 25 25.5 22.8 25.5 19.8C22.8 20.2 20.6 22.5 20 25.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Header({ onOpenInquiry }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Top Announcement Bar */}
      <div className="bg-[#2F2018] px-3 py-2 text-center text-[11.5px] font-medium tracking-wide text-[#FAF5EC] sm:px-6 sm:text-[13px]">
        <p className="mx-auto max-w-6xl leading-snug">
          Baked Fresh to Order
          <span className="mx-1.5 text-[#D9A760] sm:mx-2" aria-hidden="true">
            •
          </span>
          Custom Dietary &amp; Allergy-Friendly
          <span className="mx-1.5 text-[#D9A760] sm:mx-2" aria-hidden="true">
            •
          </span>
          <span className="sm:whitespace-nowrap">
            Local Pickup in Mendota Heights (Closed Saturdays)
          </span>
        </p>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#E3D5C1] bg-[#FAF5EC]/95 shadow-[0_8px_24px_-16px_rgba(47,32,24,0.22)] backdrop-blur-md'
            : 'border-[#E3D5C1]/80 bg-[#FAF5EC]/90 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Wordmark */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-[#2F2018] focus-visible:rounded-lg"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3EAD9] text-[#B65A3A] ring-1 ring-[#E3D5C1] transition-transform duration-200 group-hover:scale-105">
              <BakeryEmblem className="h-8 w-8" />
            </span>
            <div className="leading-tight">
              <span className="block font-serif text-lg font-semibold tracking-tight text-[#2F2018] sm:text-xl">
                {BUSINESS_INFO.name}
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-[#6F5A4B] uppercase">
                Mendota Heights • Est. {BUSINESS_INFO.established}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5C4638] transition-colors hover:text-[#B65A3A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href="#inquire"
              onClick={onOpenInquiry}
              className="hidden items-center justify-center rounded-full bg-[#B65A3A] px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] shadow-sm transition-all hover:bg-[#97462A] active:scale-[0.98] sm:inline-flex"
            >
              Request a Custom Bake
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E3D5C1] bg-[#FFFDF9] text-[#2F2018] transition-colors hover:bg-[#F3EAD9] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-[#E3D5C1] bg-[#FFFDF9] px-4 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-medium text-[#2F2018] transition-colors hover:bg-[#F3EAD9]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E3D5C1]/80 pt-3.5">
              <a
                href="#inquire"
                onClick={() => {
                  handleNavClick()
                  onOpenInquiry()
                }}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#B65A3A] px-5 text-base font-semibold text-[#FFFDF9] shadow-sm transition-colors hover:bg-[#97462A]"
              >
                Request a Custom Bake
              </a>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#E3D5C1] bg-[#FAF5EC] px-4 text-sm font-semibold text-[#2F2018] transition-colors hover:bg-[#F3EAD9]"
              >
                <MessageCircle className="h-4 w-4 text-[#B65A3A]" />
                Message Hannah on Facebook
              </a>

              <div className="mt-1 space-y-1.5 rounded-xl bg-[#FAF5EC] p-3 text-xs text-[#5C4638]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B65A3A]" />
                  <span>
                    <strong className="font-semibold text-[#2F2018]">
                      {BUSINESS_INFO.fullAddress}
                    </strong>{' '}
                    — Local pickup only
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B65A3A]" />
                  <span>Sun–Thu 10am–10pm • Fri 10am–4pm • Closed Sat</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
