'use client'

import { useCallback, useState } from 'react'
import Link from 'next/link'
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { AllergenNotice } from './AllergenNotice'
import { CustomOrderForm, type OrderPreselection } from './CustomOrderForm'
import { HeroCarousel } from './HeroCarousel'
import { MenuShowcase } from './MenuShowcase'
import { ReviewsAndPickup } from './ReviewsAndPickup'
import { BAKERY_STATIC_INFO, HOW_IT_WORKS_STEPS } from '@/sanity/lib/fallbackData'
import type { BakeryPageContent } from '@/sanity/lib/types'

interface BakeryHomeClientProps {
  content: BakeryPageContent
}

export function BakeryHomeClient({ content }: BakeryHomeClientProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [preselection, setPreselection] = useState<OrderPreselection | null>(null)

  const { siteSettings, heroSlides, menuCategories, orderFormConfig, reviews } = content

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
    (categoryTitle: string, dietaryTag?: string) => {
      setPreselection({ category: categoryTitle, dietary: dietaryTag, nonce: Date.now() })
      scrollToInquiry()
    },
    [scrollToInquiry],
  )

  const handleSelectDietary = useCallback(
    (dietary: string) => {
      setPreselection({ dietary, nonce: Date.now() })
      scrollToInquiry()
    },
    [scrollToInquiry],
  )

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAF9] text-[#162C2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#174447] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Sticky Top Announcement Bar + v3 Minimalist Header (v5 Bold Proof Teal & Aqua Palette) */}
      <header className="sticky top-0 z-40">
        {siteSettings.topBannerEnabled && siteSettings.topBannerText && (
          <div
            role="region"
            aria-label="Bakery announcement"
            className="bg-[#174447] px-3 py-2 text-center text-[11.5px] font-semibold tracking-wide text-[#EAF7F6] sm:px-6 sm:text-xs"
          >
            <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 leading-snug">
              <span
                className="hidden h-2 w-2 shrink-0 rounded-full bg-[#65DFDF] sm:inline-block"
                aria-hidden="true"
              />
              <span>{siteSettings.topBannerText}</span>
            </p>
          </div>
        )}

        <div className="border-b border-[#D5E7E5] bg-white/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <a href="#top" className="group flex items-center gap-3">
              <img
                src={BAKERY_STATIC_INFO.logoUrl}
                alt="Proof Home Bakery official logo"
                className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105"
              />
              <div className="leading-none">
                <span className="block font-serif text-2xl font-bold tracking-tight text-[#162C2E]">
                  {BAKERY_STATIC_INFO.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.2em] text-[#4C6567] uppercase">
                  Est. {BAKERY_STATIC_INFO.established} • {BAKERY_STATIC_INFO.owner}
                </span>
              </div>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              <a
                href="#specialties"
                className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
              >
                Our Menu
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
              >
                How It Works
              </a>
              <a
                href="#story"
                className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
              >
                Our Story
              </a>
              <a
                href="#reviews"
                className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
              >
                Reviews &amp; Pickup
              </a>
              <button
                type="button"
                onClick={scrollToInquiry}
                className="inline-flex min-h-[42px] items-center rounded-full bg-[#174447] px-5 text-xs font-bold tracking-wider text-white uppercase shadow-xs transition-colors hover:bg-[#0F3134]"
              >
                Request a Bake
              </button>
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] text-[#162C2E] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {mobileOpen && (
            <div className="border-t border-[#D5E7E5] bg-white px-4 py-4 shadow-lg lg:hidden">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {[
                  { label: 'Our Menu', href: '#specialties' },
                  { label: 'How Ordering Works', href: '#how-it-works' },
                  { label: 'Hannah’s Story & Policies', href: '#story' },
                  { label: 'Reviews & Pickup Hours', href: '#reviews' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#162C2E] hover:bg-[#EAF4F3]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  scrollToInquiry()
                }}
                className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#174447] text-sm font-bold text-white"
              >
                Request a Custom Bake
              </button>
            </div>
          )}
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section with Swipeable Touch-Friendly Carousel */}
        <HeroCarousel
          slides={heroSlides}
          siteSettings={siteSettings}
          onOpenInquiry={scrollToInquiry}
        />

        {/* 2. v3 Clickable Menu Categories -> Opens Full Multi-Photo Gallery Modal */}
        <MenuShowcase
          categories={menuCategories}
          onInquireCategory={handleInquireCategory}
        />

        {/* 3. v3 Numbered 1 · 2 · 3 Ordering Steps + Dynamic Dietary Picker */}
        <section id="how-it-works" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                Simple Pre-Order Flow
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
                Fresh from the Oven to Your Table
              </h2>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div key={step.number} className="flex items-start gap-4">
                  <span className="font-serif text-5xl leading-none font-semibold text-[#65DFDF] drop-shadow-[0_1px_0_rgba(23,68,71,0.35)]">
                    {step.number}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-sm font-bold tracking-wide text-[#174447] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3E5557]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Dietary & Allergy Quick-Picker Bar */}
            <div
              id="dietary"
              className="mt-14 rounded-[1.75rem] border border-[#CFE3E1] bg-[#EAF4F3] p-6 text-center sm:p-8"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                Custom Dietary &amp; Allergy Adaptations
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#3E5557]">
                Tap any dietary requirement to pre-select it in the custom bake form—from
                celiac-conscious Gluten-Free Sufganiyot to dairy-free celebration cakes.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {orderFormConfig.dietaryCheckboxOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectDietary(option)}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-[#BBD6D4] bg-white px-4 text-xs font-bold text-[#162C2E] transition-colors hover:border-[#174447] hover:bg-[#174447] hover:text-white"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. v3 Side-by-Side Story & Order Policies */}
        <section id="story" className="border-t border-[#D5E7E5] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                  About {BAKERY_STATIC_INFO.owner}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold text-[#162C2E]">
                  Rooted in Weekly Family Challah Since Childhood
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#3E5557] sm:text-base">
                  Hannah Hofrichter grew up braiding weekly challah beside her mom and grandmother.
                  In 2016 she launched Proof Home Bakery in Mendota Heights after baking soft
                  sandwich breads for her husband and neighbors—and soon grew through local
                  word-of-mouth by fulfilling thoughtful dietary and allergy-friendly bakes that
                  bring everyone back to the table.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#174447]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFF5F4] px-3.5 py-2 text-[#143739]">
                    <MapPin className="h-3.5 w-3.5" />
                    {siteSettings.pickupLocationLabel}
                  </span>
                  {siteSettings.googleMapsUrl && (
                    <a
                      href={siteSettings.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-[#65DFDF] decoration-2 underline-offset-4 hover:text-[#0F3134]"
                    >
                      <span>View Area on Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div id="policies" className="lg:col-span-6">
                <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                  Good to Know Before Ordering
                </p>
                <div className="mt-4 divide-y divide-[#D5E7E5] border-y border-[#D5E7E5]">
                  <div className="py-4">
                    <h3 className="text-sm font-bold text-[#162C2E]">
                      Pre-Order &amp; Deposit Policy
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#3E5557]">
                      {orderFormConfig.depositPolicyText}
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-bold text-[#162C2E]">
                      Scheduled Local Pickup Only
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#3E5557]">
                      {siteSettings.pickupLocationLabel}. As a registered Minnesota cottage home
                      bakery, orders are picked up by appointment only—no walk-ins or shipping.
                    </p>
                  </div>
                  <div className="py-4">
                    <h3 className="text-sm font-bold text-[#162C2E]">
                      Custom Pricing Per Request
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#3E5557]">
                      Every bake is quoted individually based on exact ingredients, specialty
                      flours, and portion size before anything is booked on the calendar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Curated Google/Facebook Reviews + Pickup & Maps Section */}
        <ReviewsAndPickup reviews={reviews} siteSettings={siteSettings} />

        {/* 6. Prominent Allergen Notice + Sanity-Driven Dynamic Order Form */}
        <CustomOrderForm
          config={orderFormConfig}
          siteSettings={siteSettings}
          preselection={preselection}
        />
      </main>

      {/* Deep Proof Teal Footer with Repeated Allergen Notice */}
      <footer className="bg-[#143336] text-[#EAF4F3]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Repeated Allergen & Kitchen Notice in Footer */}
          <div className="mb-10">
            <AllergenNotice
              title={siteSettings.allergenDisclaimerTitle}
              body={siteSettings.allergenDisclaimerBody}
              variant="footer"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-flex items-center gap-3">
                <img
                  src={BAKERY_STATIC_INFO.logoUrl}
                  alt="Proof Home Bakery official logo"
                  className="h-11 w-11 rounded-xl object-cover ring-1 ring-white/20"
                />
                <div>
                  <span className="block font-serif text-2xl font-bold text-white">
                    {BAKERY_STATIC_INFO.name}
                  </span>
                  <span className="block text-xs tracking-wider text-[#A9CECC] uppercase">
                    By {BAKERY_STATIC_INFO.owner} • Est. {BAKERY_STATIC_INFO.established}
                  </span>
                </div>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CDE4E3]">
                {siteSettings.pickupLocationLabel}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={BAKERY_STATIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-bold text-white transition-colors hover:border-[#65DFDF] hover:text-[#65DFDF]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#65DFDF]" />
                  Facebook
                </a>
                <a
                  href={BAKERY_STATIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 text-xs font-bold text-white transition-colors hover:border-[#65DFDF] hover:text-[#65DFDF]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#65DFDF]" />
                  Instagram
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="md:col-span-4">
              <h3 className="font-serif text-xl font-semibold text-white">Pickup &amp; Hours</h3>
              <dl className="mt-3 space-y-2 text-sm">
                {siteSettings.businessHours.map((row) => {
                  const isClosed = row.hours.toLowerCase().includes('closed')
                  return (
                    <div key={row.day} className="flex justify-between gap-3">
                      <dt className="text-[#CDE4E3]">{row.day}</dt>
                      <dd className={isClosed ? 'font-bold text-[#F5B0C0]' : 'font-semibold text-white'}>
                        {row.hours}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-serif text-xl font-semibold text-white">Explore</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#CDE4E3]">
                <li>
                  <a href="#specialties" className="hover:text-[#65DFDF]">
                    Our Menu
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#65DFDF]">
                    Reviews &amp; Pickup
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#65DFDF]">
                    Hannah&rsquo;s Story
                  </a>
                </li>
                <li>
                  <a href="#inquire" className="font-semibold text-[#65DFDF] hover:underline">
                    Request a Custom Bake →
                  </a>
                </li>
                <li className="pt-1">
                  <Link href="/studio" className="text-xs text-[#9CC2C0] hover:text-white">
                    Owner Studio Login →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (extra mobile clearance for sticky action bar) */}
        <div className="border-t border-white/10 bg-[#0E2628] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#A2C5C3] md:py-3.5">
          <p className="mx-auto max-w-6xl">
            © {new Date().getFullYear()} {BAKERY_STATIC_INFO.name} • Mendota Heights, Minnesota •
            Pre-order &amp; scheduled pickup only
          </p>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (< 768px — Bold Proof Teal & Mist, Zero Orange) */}
      <div
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#BBD6D4] bg-white/95 px-2.5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(20,51,54,0.22)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={scrollToInquiry}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#174447] px-3 text-xs font-bold whitespace-nowrap text-white shadow-xs transition-colors active:bg-[#0F3134]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#65DFDF]" />
            <span>Request a Custom Bake</span>
          </button>

          <button
            type="button"
            onClick={scrollToHours}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#BBD6D4] bg-[#EAF4F3] px-3.5 text-xs font-bold whitespace-nowrap text-[#174447] transition-colors active:bg-[#DFF5F4]"
          >
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>Hours &amp; Pickup</span>
          </button>
        </div>
      </div>
    </div>
  )
}
