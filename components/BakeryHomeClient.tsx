'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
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
import { BAKERY_STATIC_INFO } from '@/sanity/lib/fallbackData'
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
    <div className="flex min-h-screen flex-col bg-white text-[#162C2E]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#174447] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Top Pre-Order Notice — Scrolls naturally away to keep mobile header slim */}
      {siteSettings.topBannerEnabled && siteSettings.topBannerText && (
        <div
          role="region"
          aria-label="Bakery announcement"
          className="bg-[#174447] px-3 py-2 text-center text-[11.5px] font-medium tracking-wide text-[#EAF7F6] sm:px-6 sm:text-xs"
        >
          <p className="mx-auto max-w-6xl leading-snug">{siteSettings.topBannerText}</p>
        </div>
      )}

      {/* Slim Calm Minimalist Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3EFEE] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <a href="#top" className="group flex items-center gap-2.5">
            <Image
              src={BAKERY_STATIC_INFO.logoUrl}
              alt="Proof Home Bakery official logo"
              width={36}
              height={36}
              priority
              className="h-9 w-9 shrink-0 rounded-lg object-cover ring-1 ring-black/10"
            />
            <span className="font-serif text-xl font-bold tracking-tight text-[#162C2E] sm:text-2xl">
              {BAKERY_STATIC_INFO.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <a
              href="#specialties"
              className="text-sm font-medium text-[#476062] transition-colors hover:text-[#174447]"
            >
              Menu
            </a>
            <a
              href="#story"
              className="text-sm font-medium text-[#476062] transition-colors hover:text-[#174447]"
            >
              Story
            </a>
            <a
              href="#reviews"
              className="text-sm font-medium text-[#476062] transition-colors hover:text-[#174447]"
            >
              Reviews
            </a>
            <a
              href="#policies"
              className="text-sm font-medium text-[#476062] transition-colors hover:text-[#174447]"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={scrollToInquiry}
              className="inline-flex min-h-[40px] items-center rounded-full bg-[#174447] px-5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0F3134]"
            >
              Request a Bake
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#162C2E] hover:bg-[#F2F8F7] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#E3EFEE] bg-white px-4 py-4 shadow-md lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[
                { label: 'Menu', href: '#specialties' },
                { label: 'Meet Hannah', href: '#story' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'FAQ & Policies', href: '#policies' },
                { label: 'Pickup & Hours', href: '#pickup-hours' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#162C2E] hover:bg-[#F2F8F7]"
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
              className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#174447] text-sm font-semibold text-white"
            >
              Request a Custom Bake
            </button>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* 1. Calm Editorial Hero */}
        <HeroCarousel
          slides={heroSlides}
          siteSettings={siteSettings}
          onOpenInquiry={scrollToInquiry}
        />

        {/* Optional Seasonal / Holiday Pre-Order Note (Only shown when enabled in Sanity) */}
        {siteSettings.seasonalBannerEnabled && siteSettings.seasonalTitle && (
          <section
            aria-label="Seasonal holiday pre-order spotlight"
            className="border-b border-[#E3EFEE] bg-[#F2F8F7] py-6"
          >
            <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
              <div className="border-l-2 border-[#174447] pl-4">
                <p className="text-[11px] font-bold tracking-[0.18em] text-[#174447] uppercase">
                  {siteSettings.seasonalBadge || 'Seasonal Pre-Order'}
                  {siteSettings.seasonalCutoffNote ? ` · ${siteSettings.seasonalCutoffNote}` : ''}
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#162C2E]">
                  {siteSettings.seasonalTitle}
                </p>
                {siteSettings.seasonalDescription && (
                  <p className="mt-1 text-xs leading-relaxed text-[#476062] sm:text-sm">
                    {siteSettings.seasonalDescription}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSeasonalPreorder}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#174447] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#0F3134]"
              >
                <span>{siteSettings.seasonalCtaLabel || 'Pre-Order Seasonal Special'}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#65DFDF]" />
              </button>
            </div>
          </section>
        )}

        {/* 2. Simple 2x2 Editorial Menu Grid + Bottom-Sheet Gallery */}
        <MenuShowcase
          categories={menuCategories}
          onInquireCategory={handleInquireCategory}
        />

        {/* 3. Borderless Meet Hannah + Curated Neighbor Reviews */}
        <ReviewsAndPickup reviews={reviews} siteSettings={siteSettings} />

        {/* 4. Centered Single-Column Order Form + Quiet FAQ Accordion */}
        <CustomOrderForm
          config={orderFormConfig}
          siteSettings={siteSettings}
          preselection={preselection}
        />
      </main>

      {/* 5. Deep Proof Teal Footer — Single Authoritative Home for Pickup, Hours, Maps & Notice */}
      <footer id="pickup-hours" className="scroll-mt-20 bg-[#143336] text-[#EAF4F3]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Pickup Location */}
            <div className="md:col-span-5">
              <a href="#top" className="inline-flex items-center gap-3">
                <Image
                  src={BAKERY_STATIC_INFO.logoUrl}
                  alt="Proof Home Bakery official logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-lg object-cover ring-1 ring-white/20"
                />
                <div>
                  <span className="block font-serif text-2xl font-bold text-white">
                    {BAKERY_STATIC_INFO.name}
                  </span>
                  <span className="block text-[11px] tracking-wider text-[#A9CECC] uppercase">
                    By {BAKERY_STATIC_INFO.owner} • Est. {BAKERY_STATIC_INFO.established}
                  </span>
                </div>
              </a>

              <p className="mt-4 text-sm leading-relaxed text-[#CDE4E3]">
                {siteSettings.pickupLocationLabel}
              </p>

              {siteSettings.googleMapsUrl && (
                <a
                  href={siteSettings.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#65DFDF] underline underline-offset-4 hover:text-white"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>View pickup area on Google Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}

              <div className="mt-5 flex items-center gap-5 text-xs font-semibold text-[#CDE4E3]">
                <a
                  href={BAKERY_STATIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#65DFDF]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#65DFDF]" />
                  Facebook
                </a>
                <a
                  href={BAKERY_STATIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#65DFDF]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#65DFDF]" />
                  Instagram
                </a>
              </div>
            </div>

            {/* Authoritative Pickup Hours */}
            <div className="md:col-span-4">
              <h3 className="font-serif text-xl font-semibold text-white">Pickup Hours</h3>
              <dl className="mt-3.5 space-y-2 text-sm">
                {siteSettings.businessHours.map((row) => {
                  const isClosed = row.hours.toLowerCase().includes('closed')
                  return (
                    <div key={row.day} className="flex justify-between gap-3">
                      <dt className="text-[#CDE4E3]">{row.day}</dt>
                      <dd
                        className={
                          isClosed ? 'font-semibold text-[#F5B0C0]' : 'font-medium text-white'
                        }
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
              <ul className="mt-3.5 space-y-2 text-sm text-[#CDE4E3]">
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
                    Neighbor Reviews
                  </a>
                </li>
                <li>
                  <a href="#policies" className="hover:text-[#65DFDF]">
                    FAQ &amp; Policies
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

          {/* Quiet Footer Allergen & MN Cottage Food Notice */}
          <div className="mt-10 border-t border-white/10 pt-8">
            <AllergenNotice
              title={siteSettings.allergenDisclaimerTitle}
              body={siteSettings.allergenDisclaimerBody}
              cottageFoodNotice={siteSettings.cottageFoodNotice}
              variant="footer"
            />
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 bg-[#0E2628] px-4 pt-3 pb-[calc(5rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#9BC1BF] md:py-3.5">
          <p className="mx-auto max-w-5xl">
            © {new Date().getFullYear()} {BAKERY_STATIC_INFO.name} • Mendota Heights, Minnesota •
            Pre-order &amp; scheduled pickup only
          </p>
        </div>
      </footer>

      {/* Slim Mobile Quick Bar (< 768px) */}
      <div
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCEAE8] bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-md items-center gap-2">
          <button
            type="button"
            onClick={scrollToInquiry}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#174447] px-4 text-xs font-semibold whitespace-nowrap text-white active:bg-[#0F3134]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#65DFDF]" />
            <span>Request a Custom Bake</span>
          </button>

          <button
            type="button"
            onClick={scrollToHours}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#D5E7E5] bg-white px-4 text-xs font-semibold whitespace-nowrap text-[#174447] active:bg-[#F2F8F7]"
          >
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>Hours</span>
          </button>
        </div>
      </div>
    </div>
  )
}
