'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Calendar,
  Clock,
  Instagram,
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
    (categoryTitle: string, dietaryTag?: string, featuredItemName?: string) => {
      setPreselection({
        category: categoryTitle,
        dietary: dietaryTag,
        featuredItem: featuredItemName,
        nonce: Date.now(),
      })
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

  const handleSeasonalPreorder = useCallback(() => {
    const seasonalFallbackCategory =
      orderFormConfig.categoryOptions.find(
        (opt) =>
          opt.toLowerCase().includes('holiday') ||
          opt.toLowerCase().includes('other') ||
          opt.toLowerCase().includes('bespoke'),
      ) ||
      orderFormConfig.categoryOptions[orderFormConfig.categoryOptions.length - 1] ||
      'Other / Custom Request'

    setPreselection({
      category: seasonalFallbackCategory,
      featuredItem: siteSettings.seasonalTitle || 'Seasonal Pre-Order Special',
      nonce: Date.now(),
    })
    scrollToInquiry()
  }, [orderFormConfig.categoryOptions, siteSettings.seasonalTitle, scrollToInquiry])

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAF9] text-[#162C2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#174447] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Top Announcement Bar — Visible immediately at top of page, scrolls naturally to keep mobile header slim */}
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

      {/* Slim Sticky v3 Minimalist Header (v5 Bold Proof Teal & Aqua Palette) */}
      <header className="sticky top-0 z-40 border-b border-[#D5E7E5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <Image
              src={BAKERY_STATIC_INFO.logoUrl}
              alt="Proof Home Bakery official logo"
              width={40}
              height={40}
              priority
              className="h-10 w-10 shrink-0 rounded-lg object-cover ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="block font-serif text-xl font-bold tracking-tight text-[#162C2E] sm:text-2xl">
                {BAKERY_STATIC_INFO.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.2em] text-[#4C6567] uppercase">
                Est. {BAKERY_STATIC_INFO.established} • {BAKERY_STATIC_INFO.owner}
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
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
              Meet Hannah
            </a>
            <a
              href="#reviews"
              className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
            >
              Reviews &amp; Pickup
            </a>
            <a
              href="#policies"
              className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
            >
              FAQ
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] text-[#162C2E] lg:hidden"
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
                { label: 'Meet Hannah & Reviews', href: '#story' },
                { label: 'Pickup Hours & Maps', href: '#pickup-hours' },
                { label: 'Order Policies & FAQ', href: '#policies' },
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
      </header>

      <main id="main-content" className="flex-1">
        {/* 1. Hero Section with Swipeable Touch-Friendly Carousel */}
        <HeroCarousel
          slides={heroSlides}
          siteSettings={siteSettings}
          reviewCount={reviews.length}
          onOpenInquiry={scrollToInquiry}
        />

        {/* Optional Seasonal / Holiday Pre-Order Spotlight (Toggleable from Sanity Studio) */}
        {siteSettings.seasonalBannerEnabled && siteSettings.seasonalTitle && (
          <section
            aria-label="Seasonal holiday pre-order spotlight"
            className="border-b border-[#D5E7E5] bg-[#F7FAF9] py-6 sm:py-8"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-5 rounded-[1.75rem] border border-[#174447]/20 bg-[#1C4A4D] p-6 text-white shadow-[0_18px_40px_-24px_rgba(20,51,54,0.45)] md:flex-row md:items-center sm:p-7">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {siteSettings.seasonalBadge && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65DFDF]/20 px-3 py-1 text-[11px] font-bold tracking-wider text-[#65DFDF] uppercase">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{siteSettings.seasonalBadge}</span>
                      </span>
                    )}
                    {siteSettings.seasonalCutoffNote && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2E8E7]">
                        <Calendar className="h-3.5 w-3.5 text-[#65DFDF]" />
                        <span>{siteSettings.seasonalCutoffNote}</span>
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                    {siteSettings.seasonalTitle}
                  </h2>

                  {siteSettings.seasonalDescription && (
                    <p className="mt-1.5 text-sm leading-relaxed text-[#D2E8E7]">
                      {siteSettings.seasonalDescription}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleSeasonalPreorder}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#65DFDF] px-6 text-sm font-bold text-[#0E2628] shadow-sm transition-colors hover:bg-[#88EFEF] active:scale-[0.99]"
                >
                  <span>{siteSettings.seasonalCtaLabel || 'Pre-Order Seasonal Special'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 2. v3 Clickable Menu Categories -> Opens Mobile Bottom Sheet / Desktop Gallery Modal */}
        <MenuShowcase
          categories={menuCategories}
          onInquireCategory={handleInquireCategory}
        />

        {/* 3. v3 Numbered 1 · 2 · 3 Ordering Steps + Dynamic Dietary Quick-Picker */}
        <section id="how-it-works" className="bg-white py-14 sm:py-20">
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
              className="mt-12 rounded-[1.75rem] border border-[#CFE3E1] bg-[#EAF4F3] p-6 text-center sm:p-8"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-[#174447] uppercase">
                Custom Dietary &amp; Allergy Adaptations
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#3E5557]">
                Tap any dietary requirement to pre-select it in the custom bake form—from
                Gluten-Free Sufganiyot to dairy-free celebration cakes.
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

        {/* 4. Combined Trust Band: Editable Meet Hannah + Google/Facebook Reviews + Pickup & Maps */}
        <ReviewsAndPickup reviews={reviews} siteSettings={siteSettings} />

        {/* 5. Prominent Allergen & Cottage Notice + Smart Order Form + Collapsible FAQ */}
        <CustomOrderForm
          config={orderFormConfig}
          siteSettings={siteSettings}
          preselection={preselection}
        />
      </main>

      {/* Deep Proof Teal Footer with Repeated Allergen & MN Cottage Food Notice */}
      <footer className="bg-[#143336] text-[#EAF4F3]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          {/* Repeated Allergen & Kitchen Notice in Footer */}
          <div className="mb-10">
            <AllergenNotice
              title={siteSettings.allergenDisclaimerTitle}
              body={siteSettings.allergenDisclaimerBody}
              cottageFoodNotice={siteSettings.cottageFoodNotice}
              variant="footer"
            />
          </div>

          <div className="grid gap-8 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-flex items-center gap-3">
                <Image
                  src={BAKERY_STATIC_INFO.logoUrl}
                  alt="Proof Home Bakery official logo"
                  width={44}
                  height={44}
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
                      <dd
                        className={isClosed ? 'font-bold text-[#F5B0C0]' : 'font-semibold text-white'}
                      >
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
                  <a href="#story" className="hover:text-[#65DFDF]">
                    Meet Hannah
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#65DFDF]">
                    Reviews &amp; Pickup
                  </a>
                </li>
                <li>
                  <a href="#policies" className="hover:text-[#65DFDF]">
                    Order Policies &amp; FAQ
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
