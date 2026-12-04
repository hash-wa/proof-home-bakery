import { useState } from 'react'
import {
  ArrowRight,
  Clock,
  Flame,
  HeartHandshake,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Wheat,
  X,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  DIETARY_HIGHLIGHTS,
  FROM_HANNAHS_OVEN,
  ORDER_POLICIES,
  type DietaryOption,
  type ItemTypeOption,
} from '../data/bakeryData'
import { InquiryForm } from '../components/InquiryForm'
import { ProofLogo } from '../components/ProofLogo'
import type { BakeryVersionProps } from './Version1Cottage'

const V5_SIGNATURES: {
  id: string
  title: string
  subtitle: string
  image: string
  alt: string
  itemType: ItemTypeOption
  dietary?: DietaryOption
}[] = [
  {
    id: 'v5-challah',
    title: 'Honey Za’atar Challah',
    subtitle: 'Hand-braided family recipe with honey glaze & aromatic za’atar',
    image: '/images/honey-zaatar-chellah.jpg',
    alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
    itemType: 'Challah',
  },
  {
    id: 'v5-cake',
    title: 'German Chocolate Cake',
    subtitle: 'Scratch-baked cocoa layers & toasted coconut-pecan frosting',
    image: '/images/german-chocolate-cake.jpg',
    alt: 'Homemade German Chocolate Cake',
    itemType: 'Custom Cake',
  },
  {
    id: 'v5-sufganiyot',
    title: 'Gluten-Free Sufganiyot',
    subtitle: 'Tender holiday jelly donuts recreated gluten-free to order',
    image: '/images/sufganiyot-sans-gluten.jpg',
    alt: 'Gluten-Free Sufganiyot jelly donuts',
    itemType: 'Other / Custom Request',
    dietary: 'Gluten-Free',
  },
]

const V5_PILLARS = [
  {
    icon: Wheat,
    title: 'Family-Recipe Dough',
    note: '3 generations of weekly challah craft, mixed and proofed slowly.',
  },
  {
    icon: HeartHandshake,
    title: 'Allergy-Safe Flexibility',
    note: 'GF, dairy-free, vegan, keto, paleo & single-ingredient eliminations.',
  },
  {
    icon: Flame,
    title: '100% Made to Order',
    note: 'Zero shelf stock—custom-quoted and baked fresh for your date.',
  },
  {
    icon: MapPin,
    title: 'Mendota Heights Pickup',
    note: '1627 Pamela Ln • Sun–Thu 10–10, Fri 10–4 • Closed Saturdays.',
  },
]

export function Version5AquaBotanical({
  preselection,
  onOpenInquiry,
  onOpenHours,
  onInquireCategory,
  onSelectDietary,
}: BakeryVersionProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="font-dm flex min-h-screen flex-col bg-[#F7FAF9] text-[#162C2E]">
      {/* Modern Organic Header Harmonized with Proof's Signature Aqua Logo */}
      <header className="sticky top-0 z-40">
        <div className="bg-[#174447] px-3 py-2 text-center text-[11.5px] font-medium tracking-wide text-[#EAF7F6] sm:text-xs">
          Baked Fresh to Order
          <span className="mx-2 text-[#65DFDF]" aria-hidden="true">
            •
          </span>
          Custom Allergy-Friendly Bakes
          <span className="mx-2 text-[#65DFDF]" aria-hidden="true">
            •
          </span>
          Mendota Heights Pickup (Closed Saturdays)
        </div>

        <div className="border-b border-[#D5E7E5] bg-[#F7FAF9]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <ProofLogo size="sm" />
              <div className="leading-tight">
                <span className="font-fraunces block text-lg font-semibold text-[#162C2E] sm:text-xl">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-[11px] font-medium text-[#4C6A6C]">
                  Mendota Heights • Est. {BUSINESS_INFO.established}
                </span>
              </div>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              {[
                { label: 'Signatures', href: '#specialties' },
                { label: 'Dietary Care', href: '#dietary' },
                { label: 'Hannah’s Story', href: '#story' },
                { label: 'Policies', href: '#policies' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#3E5557] transition-colors hover:text-[#174447]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="hidden min-h-[42px] items-center rounded-full bg-[#C67242] px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#A95D32] sm:inline-flex"
              >
                Request a Bake
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CBE0DE] bg-white text-[#162C2E] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="border-t border-[#D5E7E5] bg-white px-4 py-4 lg:hidden">
              <div className="flex flex-col gap-1">
                {[
                  { label: 'Signature Bakes', href: '#specialties' },
                  { label: 'Dietary & Allergy Options', href: '#dietary' },
                  { label: 'Hannah’s Story', href: '#story' },
                  { label: 'Order Policies', href: '#policies' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-[#162C2E] hover:bg-[#EEF7F6]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenInquiry()
                }}
                className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#C67242] text-sm font-semibold text-white"
              >
                Request a Custom Bake
              </button>
            </div>
          )}
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO — Soft Organic Botanical + Proof Aqua Accents (Inspired by Image 4!) */}
        <section id="top" className="relative overflow-hidden bg-[#EAF4F3] pb-16 pt-10 sm:pb-20 sm:pt-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#65DFDF]/35 px-3.5 py-1.5 text-xs font-bold text-[#143739]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Proof Home Bakery • Mendota Heights</span>
                </div>

                <h1 className="font-fraunces mt-5 text-4xl leading-[1.1] font-semibold text-[#162C2E] sm:text-5xl">
                  Bakes you&rsquo;ll love from the{' '}
                  <span className="italic font-normal text-[#175B5E]">very first slice.</span>
                </h1>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3E5557]">
                  Hand-braided challah, scratch celebration cakes, morning scones &amp; donuts, and
                  custom gluten-free &amp; allergy-safe treats—made to order by Hannah Hofrichter.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#C67242] px-7 text-sm font-semibold text-white shadow-[0_12px_26px_-12px_rgba(198,114,66,0.65)] transition-colors hover:bg-[#A95D32]"
                  >
                    Request a Custom Bake
                  </button>
                  <a
                    href="#specialties"
                    className="inline-flex min-h-[50px] items-center justify-center gap-1.5 rounded-full border border-[#BBD6D4] bg-white px-6 text-sm font-semibold text-[#162C2E] transition-colors hover:bg-[#F2FAF9]"
                  >
                    <span>See Signature Bakes</span>
                    <ArrowRight className="h-4 w-4 text-[#174447]" />
                  </a>
                </div>

                {/* Image 4 style 3 micro-icon trust row */}
                <div className="mt-8 flex flex-wrap gap-5 text-xs font-semibold text-[#2E4B4D]">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#174447] shadow-2xs">
                      <Wheat className="h-4 w-4" />
                    </span>
                    100% Scratch
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#174447] shadow-2xs">
                      <HeartHandshake className="h-4 w-4" />
                    </span>
                    Allergy-Adapted
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#174447] shadow-2xs">
                      <Clock className="h-4 w-4" />
                    </span>
                    Closed Saturdays
                  </span>
                </div>
              </div>

              {/* Right: Organic Framed Hero Photo + Proof Aqua Tag */}
              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-md lg:max-w-lg">
                  <div className="overflow-hidden rounded-[2.5rem] border-4 border-white bg-white p-2.5 shadow-[0_26px_60px_-30px_rgba(22,44,46,0.34)]">
                    <div className="aspect-square overflow-hidden rounded-[2rem] bg-[#EAF4F3]">
                      <img
                        src="/images/honey-zaatar-chellah.jpg"
                        alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#CBE0DE] bg-white px-4 py-2.5 text-xs shadow-2xs">
                    <span className="font-semibold text-[#162C2E]">
                      1627 Pamela Ln, Mendota Heights
                    </span>
                    <span className="rounded-full bg-[#65DFDF]/40 px-2.5 py-0.5 font-bold text-[#143739]">
                      Est. 2016
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Gentle Organic Wave Divider (Image 4 signature detail!) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 leading-none text-[#F7FAF9]">
            <svg
              viewBox="0 0 1440 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-full sm:h-10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 24C240 56 480 0 720 28C960 56 1200 10 1440 28V56H0V24Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </section>

        {/* SECTION 2: 4-Column Icon Pillars Row (Image 4 Layout!) */}
        <section className="bg-[#F7FAF9] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {V5_PILLARS.map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div key={pillar.title} className="text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E1F3F2] text-[#174447]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="font-fraunces mt-3 text-lg font-semibold text-[#162C2E]">
                      {pillar.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4C6567]">{pillar.note}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: Deep Proof Teal Signature Panel (Image 4's Colored Spotlight Band!) */}
        <section id="specialties" className="bg-[#F7FAF9] py-6 sm:py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[#1C4A4D] px-5 py-10 text-white shadow-[0_24px_60px_-30px_rgba(22,44,46,0.5)] sm:px-10 sm:py-12">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="inline-block rounded-full bg-[#65DFDF]/20 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#8FF0EF] uppercase">
                    Signature Specialties
                  </span>
                  <h2 className="font-fraunces mt-2 text-3xl font-semibold text-white sm:text-4xl">
                    Most-Requested Bakes
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full bg-[#FAF6F0] px-5 text-xs font-bold text-[#162C2E] transition-colors hover:bg-[#65DFDF] md:self-auto"
                >
                  <span>Start a Custom Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {V5_SIGNATURES.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-3xl bg-white/10 p-4 backdrop-blur-xs ring-1 ring-white/12"
                  >
                    <div className="aspect-square overflow-hidden rounded-2xl bg-white">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <h3 className="font-fraunces mt-4 text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#D2E8E7]">
                      {item.subtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onInquireCategory(item.itemType, item.dietary)}
                      className="mt-4 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#65DFDF] text-xs font-bold text-[#112E30] transition-colors hover:bg-[#8CF0F0]"
                    >
                      <span>Inquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: "From Hannah's Oven" Compact Horizontal Cards with '+' Quick-Inquire (Image 4!) */}
        <section className="bg-[#F7FAF9] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-widest text-[#175B5E] uppercase">
                From Hannah&rsquo;s Oven
              </p>
              <h2 className="font-fraunces mt-1 text-2xl font-semibold text-[#162C2E] sm:text-3xl">
                Morning Pastries &amp; Small-Batch Treats
              </h2>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {FROM_HANNAHS_OVEN.map((bake) => (
                <article
                  key={bake.id}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#D4E6E4] bg-white p-3 shadow-2xs transition-shadow hover:shadow-sm"
                >
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#EAF4F3]">
                    <img
                      src={bake.src}
                      alt={bake.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-fraunces text-base font-semibold text-[#162C2E]">
                      {bake.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-[#4C6567]">{bake.note}</p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#175B5E]">Custom Batch</span>
                      <button
                        type="button"
                        onClick={() => onInquireCategory('Scones / Muffins / Donuts')}
                        aria-label={`Inquire about ${bake.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C4A4D] text-white transition-colors hover:bg-[#C67242]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Dietary Spotlight & Hannah's Story Organic Feature Card (Image 4 Bottom Band!) */}
        <section id="story" className="bg-[#F7FAF9] pb-14 pt-4 sm:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div
              id="dietary"
              className="grid items-center gap-8 rounded-[2.25rem] border border-[#CFE3E1] bg-[#E5F2F1] p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-[#174447] uppercase">
                  About Hannah &amp; Dietary Care
                </span>
                <h2 className="font-fraunces mt-3 text-3xl font-semibold text-[#162C2E] sm:text-4xl">
                  Thoughtfully Baked for Every Dietary Need Since 2016
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#354E50] sm:text-base">
                  Hannah Hofrichter grew up braiding weekly challah with her mom and grandmother,
                  and founded Proof Home Bakery in Mendota Heights in 2016 after baking sandwich
                  loaves for her husband and neighbors. Today she specializes in adapting recipes
                  for complex food allergies without losing warmth or flavor.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {DIETARY_HIGHLIGHTS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onSelectDietary(d.formOption)}
                      className="inline-flex min-h-[40px] items-center rounded-full border border-[#B5D5D2] bg-white px-4 text-xs font-semibold text-[#162C2E] transition-colors hover:border-[#174447] hover:bg-[#174447] hover:text-white"
                    >
                      {d.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto max-w-xs overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-sm">
                  <div className="aspect-square">
                    <img
                      src="/images/proof-logo.png"
                      alt="Proof Home Bakery official logo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Interactive Inquiry Form (V5 Modern Aqua Botanical Theme) */}
        <InquiryForm preselection={preselection} theme="v5" />

        {/* SECTION 7: Policies Strip */}
        <section id="policies" className="border-t border-[#D5E7E5] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-fraunces text-center text-2xl font-semibold text-[#162C2E] sm:text-3xl">
              Custom Order &amp; Deposit Policies
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_POLICIES.map((p) => (
                <article
                  key={p.id}
                  className="rounded-2xl border border-[#D4E6E4] bg-[#F7FAF9] p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-[#174447]" />
                  <h3 className="font-fraunces mt-3 text-base font-semibold text-[#162C2E]">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4C6567]">{p.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#143336] text-[#E4F2F1]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <ProofLogo size="md" />
            <div>
              <p className="font-fraunces text-lg font-semibold text-white">{BUSINESS_INFO.name}</p>
              <p className="text-xs text-[#B3D2D0]">
                {BUSINESS_INFO.fullAddress} • Sun–Thu 10–10 • Fri 10–4 • Closed Saturdays
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#65DFDF]" />
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-semibold text-white hover:bg-white/10"
            >
              <Instagram className="h-3.5 w-3.5 text-[#65DFDF]" />
              Instagram
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 bg-[#0E2628] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#A2C5C3] md:py-3">
          © {new Date().getFullYear()} Proof Home Bakery • Concept prototype built for Proof Home
          Bakery • Mendota Heights, MN
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#CBE0DE] bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="col-span-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#C67242] px-3 text-xs font-semibold text-white"
          >
            Request a Custom Bake
          </button>
          <button
            type="button"
            onClick={onOpenHours}
            className="col-span-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#BBD6D4] bg-[#F2FAF9] px-3 text-xs font-semibold text-[#162C2E]"
          >
            <Clock className="h-3.5 w-3.5 text-[#174447]" />
            Hours &amp; Pickup
          </button>
        </div>
      </div>
    </div>
  )
}
