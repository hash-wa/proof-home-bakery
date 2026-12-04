import { useState } from 'react'
import {
  ArrowRight,
  Cake,
  Clock,
  Cookie,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  Wheat,
  X,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  DIETARY_HIGHLIGHTS,
  HOW_IT_WORKS_STEPS,
  ORDER_POLICIES,
  type DietaryOption,
  type ItemTypeOption,
} from '../data/bakeryData'
import { InquiryForm } from '../components/InquiryForm'
import { ProofLogo } from '../components/ProofLogo'
import type { BakeryVersionProps } from './Version1Cottage'

type MinimalTab = 'all' | 'breads' | 'cakes' | 'pastries' | 'gluten-free'

interface MinimalBakeItem {
  id: string
  tab: Exclude<MinimalTab, 'all'>
  title: string
  ingredients: string
  image: string
  alt: string
  itemType: ItemTypeOption
  dietary?: DietaryOption
}

const MINIMAL_BAKE_CATALOG: MinimalBakeItem[] = [
  {
    id: 'm-challah',
    tab: 'breads',
    title: 'Honey Za’atar Challah',
    ingredients: 'Family recipe • Wildflower honey • Herb za’atar • Hand-braided',
    image: '/images/honey-zaatar-chellah.jpg',
    alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
    itemType: 'Challah',
  },
  {
    id: 'm-cake',
    tab: 'cakes',
    title: 'German Chocolate Cake',
    ingredients: 'Rich scratch cocoa sponge • Toasted pecan-coconut frosting',
    image: '/images/german-chocolate-cake.jpg',
    alt: 'Homemade German Chocolate Cake',
    itemType: 'Custom Cake',
  },
  {
    id: 'm-sufganiyot',
    tab: 'gluten-free',
    title: 'Gluten-Free Sufganiyot',
    ingredients: 'Custom GF flour blend • Jam-filled • Powdered sugar',
    image: '/images/sufganiyot-sans-gluten.jpg',
    alt: 'Gluten-Free Sufganiyot jelly donuts',
    itemType: 'Other / Custom Request',
    dietary: 'Gluten-Free',
  },
  {
    id: 'm-scones',
    tab: 'pastries',
    title: 'Cranberry Orange Scones',
    ingredients: 'Fresh citrus zest • Whole tart cranberries • Coarse sugar',
    image: '/images/cranberry-orange-scones.jpg',
    alt: 'Freshly baked Cranberry Orange Scones',
    itemType: 'Scones / Muffins / Donuts',
  },
  {
    id: 'm-donuts',
    tab: 'pastries',
    title: 'Homemade Baked Donuts',
    ingredients: 'Small-batch oven-baked rings • Sweet or savory toppings',
    image: '/images/baked-donuts.jpg',
    alt: 'Homemade Baked Donuts',
    itemType: 'Scones / Muffins / Donuts',
  },
  {
    id: 'm-muffins',
    tab: 'pastries',
    title: 'Wholesome Oat Bran Muffins',
    ingredients: 'Hearty toasted oat bran • Warmly spiced • Allergy-adaptable',
    image: '/images/oat-bran-muffins.jpg',
    alt: 'Wholesome Oat Bran Muffins',
    itemType: 'Scones / Muffins / Donuts',
  },
]

const MINIMAL_TABS: { id: MinimalTab; label: string; icon: typeof Wheat }[] = [
  { id: 'all', label: 'All Bakes', icon: Sparkles },
  { id: 'breads', label: 'Challah & Breads', icon: Wheat },
  { id: 'cakes', label: 'Celebration Cakes', icon: Cake },
  { id: 'pastries', label: 'Pastries & Donuts', icon: Cookie },
  { id: 'gluten-free', label: 'Gluten-Free', icon: Sparkles },
]

export function Version3NordicMinimal({
  preselection,
  onOpenInquiry,
  onOpenHours,
  onInquireCategory,
  onSelectDietary,
}: BakeryVersionProps) {
  const [activeTab, setActiveTab] = useState<MinimalTab>('all')
  const [mobileOpen, setMobileOpen] = useState(false)

  const visibleItems =
    activeTab === 'all'
      ? MINIMAL_BAKE_CATALOG
      : MINIMAL_BAKE_CATALOG.filter((item) => item.tab === activeTab)

  return (
    <div className="font-dm flex min-h-screen flex-col bg-white text-[#1D1A17]">
      {/* Minimalist Top Bar + Clean Header */}
      <header className="sticky top-0 z-40 border-b border-[#ECE8E1] bg-white/95 backdrop-blur-md">
        <div className="border-b border-[#F2EFEA] bg-[#FAFAF8] px-4 py-1.5 text-center text-[11px] tracking-wide text-[#6D675F]">
          Mendota Heights, MN • Baked Fresh to Order • Local Pickup Only (Closed Saturdays)
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <ProofLogo size="sm" />
            <div className="leading-none">
              <span className="font-cormorant block text-2xl font-bold tracking-tight text-[#1D1A17]">
                {BUSINESS_INFO.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium tracking-[0.2em] text-[#7D766D] uppercase">
                Est. 2016 • Hannah Hofrichter
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <a href="#specialties" className="text-sm text-[#4F4A44] hover:text-[#1D1A17]">
              Menu
            </a>
            <a href="#how-it-works" className="text-sm text-[#4F4A44] hover:text-[#1D1A17]">
              How It Works
            </a>
            <a href="#story" className="text-sm text-[#4F4A44] hover:text-[#1D1A17]">
              Story &amp; Policies
            </a>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex min-h-[40px] items-center rounded-full bg-[#1D1A17] px-5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#38332E]"
            >
              Request a Bake
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6E2DA] text-[#1D1A17] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#ECE8E1] bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                { label: 'Our Menu', href: '#specialties' },
                { label: 'How Ordering Works', href: '#how-it-works' },
                { label: 'Story & Policies', href: '#story' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#1D1A17] hover:bg-[#FAFAF8]"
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
              className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#1D1A17] text-sm font-semibold text-white"
            >
              Request a Custom Bake
            </button>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO — Airy Minimalist Split with Calm Whitespace */}
        <section id="top" className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6A3D] uppercase">
                  Cottage Home Bakery • Mendota Heights
                </p>
                <h1 className="font-cormorant mt-4 text-4xl leading-[1.06] font-semibold text-[#1D1A17] sm:text-6xl">
                  Simple ingredients.
                  <br />
                  <span className="italic font-normal text-[#7A5D36]">
                    Thoughtfully baked to order.
                  </span>
                </h1>
                <p className="mt-5 max-w-lg text-base leading-relaxed text-[#57514A]">
                  Hand-braided challah, scratch celebration cakes, breakfast pastries, and custom
                  gluten-free, dairy-free, vegan, keto &amp; allergy-safe bakes—crafted personally
                  by Hannah Hofrichter.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#1D1A17] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#38332E]"
                  >
                    <span>Request a Custom Bake</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#specialties"
                    className="inline-flex min-h-[50px] items-center px-2 text-sm font-semibold text-[#1D1A17] underline decoration-[#C8B28E] decoration-2 underline-offset-8 hover:text-[#8C6A3D]"
                  >
                    Browse the Menu
                  </a>
                </div>

                {/* Ultra-clean inline logistics line */}
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#ECE8E1] pt-6 text-xs text-[#6D675F]">
                  <div>
                    <span className="block font-semibold tracking-wider text-[#1D1A17] uppercase">
                      Pickup Only
                    </span>
                    1627 Pamela Ln, Mendota Heights
                  </div>
                  <div>
                    <span className="block font-semibold tracking-wider text-[#1D1A17] uppercase">
                      Hours
                    </span>
                    Sun–Thu 10–10 • Fri 10–4 • Closed Sat
                  </div>
                  <div>
                    <span className="block font-semibold tracking-wider text-[#1D1A17] uppercase">
                      Pricing
                    </span>
                    Custom quoted per bake (no cart)
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="mx-auto max-w-md">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-[#ECE8E1] bg-[#FAFAF8] p-2">
                    <img
                      src="/images/honey-zaatar-chellah.jpg"
                      alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                      className="h-full w-full rounded-xl object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between text-xs text-[#6D675F]">
                    <span>Honey Za&rsquo;atar Braided Challah</span>
                    <span>Baked fresh to order</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Icon-Tabbed Minimalist Menu Gallery (Inspired directly by Image 2!) */}
        <section
          id="specialties"
          className="border-t border-[#ECE8E1] bg-[#FAFAF8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-cormorant text-4xl font-semibold text-[#1D1A17] sm:text-5xl">
                Our Menu
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6D675F]">
                Filter by category and tap any bake to pre-fill your custom inquiry below.
              </p>
            </div>

            {/* Minimalist Icon Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter bakery specialties"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4"
            >
              {MINIMAL_TABS.map((tab) => {
                const Icon = tab.icon
                const selected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-h-[48px] flex-col items-center gap-1.5 border-b-2 px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                      selected
                        ? 'border-[#1D1A17] text-[#1D1A17]'
                        : 'border-transparent text-[#7B746B] hover:text-[#1D1A17]'
                    }`}
                  >
                    <Icon className="h-4 w-4 stroke-[1.6]" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Airy 3-Column Gallery Grid Showing All 6 Real Bakery Photos */}
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="w-full max-w-[320px] overflow-hidden rounded-2xl border border-[#EAE5DD] bg-white p-2 shadow-[0_12px_28px_-24px_rgba(29,26,23,0.25)] transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="aspect-square overflow-hidden rounded-xl bg-[#FAFAF8]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="font-cormorant mt-4 text-2xl font-semibold text-[#1D1A17]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#6D675F]">
                    {item.ingredients}
                  </p>
                  <button
                    type="button"
                    onClick={() => onInquireCategory(item.itemType, item.dietary)}
                    className="mt-3 inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#DCD6CC] bg-white px-4 text-xs font-semibold text-[#1D1A17] transition-colors hover:border-[#1D1A17] hover:bg-[#1D1A17] hover:text-white"
                  >
                    <span>Inquire About This</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Numbered 1 · 2 · 3 Minimalist Process & Dietary Bar (Image 2 Style!) */}
        <section id="how-it-works" className="border-t border-[#ECE8E1] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-cormorant text-center text-3xl font-semibold text-[#1D1A17] sm:text-4xl">
              Fresh from the Oven to Your Table
            </h2>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <div key={step.number} className="flex items-start gap-4">
                  <span className="font-cormorant text-5xl leading-none font-medium text-[#D8CFC2]">
                    {idx + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-sm font-bold tracking-wide text-[#1D1A17] uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#6D675F]">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Dietary & Allergy Selector Strip */}
            <div
              id="dietary"
              className="mt-14 rounded-2xl border border-[#EAE6DF] bg-[#FAFAF8] p-6 text-center sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6A3D] uppercase">
                Custom Dietary &amp; Allergy Adaptations
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-[#57514A]">
                Tap any dietary requirement to pre-select it in your custom bake inquiry—including
                celiac-conscious gluten-free classics like Hanukkah sufganiyot.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {DIETARY_HIGHLIGHTS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onSelectDietary(d.formOption)}
                    className="inline-flex min-h-[42px] items-center rounded-full border border-[#DCD6CC] bg-white px-4 text-xs font-semibold text-[#1D1A17] transition-colors hover:border-[#1D1A17] hover:bg-[#1D1A17] hover:text-white"
                  >
                    {d.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Minimalist Story + Order Policies Side-by-Side */}
        <section id="story" className="border-t border-[#ECE8E1] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6A3D] uppercase">
                  About Hannah Hofrichter
                </p>
                <h2 className="font-cormorant mt-2 text-3xl font-semibold text-[#1D1A17] sm:text-4xl">
                  Rooted in Weekly Family Challah Since Childhood
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#57514A] sm:text-base">
                  Hannah grew up braiding challah every week with her mom and grandmother. In 2016
                  she launched Proof Home Bakery in Mendota Heights after baking soft sandwich
                  breads for her husband and neighbors—and soon became known across town for
                  thoughtfully adapting beloved recipes for food allergies and specialty diets.
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-[#6D675F]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#1D1A17]" />
                    1627 Pamela Ln, Mendota Heights
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#1D1A17]" />
                    Closed Saturdays
                  </span>
                </div>
              </div>

              <div id="policies" className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6A3D] uppercase">
                  Good to Know
                </p>
                <div className="mt-4 divide-y divide-[#ECE8E1] border-y border-[#ECE8E1]">
                  {ORDER_POLICIES.map((policy) => (
                    <div key={policy.id} className="py-4">
                      <h3 className="text-sm font-bold text-[#1D1A17]">{policy.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#6D675F]">
                        {policy.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Interactive Inquiry Form (V3 Minimalist Theme) */}
        <InquiryForm preselection={preselection} theme="v3" />
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-[#E6E2DA] bg-[#181614] text-[#E8E3DC]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <ProofLogo size="sm" />
            <div>
              <p className="font-cormorant text-xl font-semibold text-white">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-xs text-[#B3ABA1]">
                {BUSINESS_INFO.fullAddress} • Sun–Thu 10 AM–10 PM, Fri 10 AM–4 PM, Closed Sat
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-[#D6CFC6]">
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 bg-[#110F0E] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#9E968C] md:py-3">
          © {new Date().getFullYear()} Proof Home Bakery • Concept prototype built for Proof Home
          Bakery • Mendota Heights, MN
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6E2DA] bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="col-span-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#1D1A17] px-3 text-xs font-semibold text-white"
          >
            Request a Custom Bake
          </button>
          <button
            type="button"
            onClick={onOpenHours}
            className="col-span-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#DCD6CC] bg-[#FAFAF8] px-3 text-xs font-semibold text-[#1D1A17]"
          >
            <Clock className="h-3.5 w-3.5" />
            Hours &amp; Pickup
          </button>
        </div>
      </div>
    </div>
  )
}
