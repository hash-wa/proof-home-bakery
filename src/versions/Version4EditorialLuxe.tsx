import { useState } from 'react'
import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  DIETARY_HIGHLIGHTS,
  ORDER_POLICIES,
  type DietaryOption,
  type ItemTypeOption,
} from '../data/bakeryData'
import { InquiryForm } from '../components/InquiryForm'
import { ProofLogo } from '../components/ProofLogo'
import type { BakeryVersionProps } from './Version1Cottage'

const V4_LOOKBOOK_ITEMS: {
  id: string
  tag: string
  title: string
  description: string
  image: string
  alt: string
  itemType: ItemTypeOption
  dietary?: DietaryOption
}[] = [
  {
    id: 'v4-sufganiyot',
    tag: 'Gluten-Free',
    title: 'Gluten-Free Sufganiyot',
    description:
      'Pillow-soft holiday jelly donuts dusted in powdered sugar—adapted from scratch without wheat.',
    image: '/images/sufganiyot-sans-gluten.jpg',
    alt: 'Gluten-Free Sufganiyot jelly donuts',
    itemType: 'Other / Custom Request',
    dietary: 'Gluten-Free',
  },
  {
    id: 'v4-scones',
    tag: 'Morning',
    title: 'Cranberry Orange Scones',
    description:
      'Tender butter-crumb scones bright with fresh citrus zest, tart cranberries, and sparkling sugar.',
    image: '/images/cranberry-orange-scones.jpg',
    alt: 'Freshly baked Cranberry Orange Scones',
    itemType: 'Scones / Muffins / Donuts',
  },
  {
    id: 'v4-muffins',
    tag: 'Wholesome',
    title: 'Oat Bran Muffins',
    description:
      'Warmly spiced neighborhood favorites baked fresh in small batches—easy to tailor dairy- or gluten-free.',
    image: '/images/oat-bran-muffins.jpg',
    alt: 'Wholesome Oat Bran Muffins',
    itemType: 'Scones / Muffins / Donuts',
  },
  {
    id: 'v4-donuts',
    tag: 'Baked Fresh',
    title: 'Homemade Baked Donuts',
    description:
      'Light, oven-baked donuts crafted to order with classic sweet glazes or savory seeded finishes.',
    image: '/images/baked-donuts.jpg',
    alt: 'Homemade Baked Donuts',
    itemType: 'Scones / Muffins / Donuts',
  },
]

export function Version4EditorialLuxe({
  preselection,
  onOpenInquiry,
  onOpenHours,
  onInquireCategory,
  onSelectDietary,
}: BakeryVersionProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-[#FCF9F6] text-[#31231E]">
      {/* Refined Editorial Header */}
      <header className="sticky top-0 z-40 border-b border-[#E3D5C9] bg-[#EFE5DC]/95 backdrop-blur-md">
        <div className="bg-[#382721] px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#F4EAE1]">
          Bespoke &amp; Allergy-Friendly Baking • Local Pickup in Mendota Heights (Closed Saturdays)
        </div>

        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <ProofLogo size="sm" />
            <div className="leading-tight">
              <span className="font-playfair block text-lg font-semibold italic text-[#31231E] sm:text-xl">
                {BUSINESS_INFO.name}
              </span>
              <span className="block text-[10px] font-medium tracking-[0.18em] text-[#7A6358] uppercase">
                Mendota Heights • Est. 2016
              </span>
            </div>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {[
              { label: 'Our Story', href: '#story' },
              { label: 'Dietary Care', href: '#dietary' },
              { label: 'Signature Bakes', href: '#specialties' },
              { label: 'Policies', href: '#policies' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5B4840] transition-colors hover:text-[#31231E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden min-h-[42px] items-center rounded-full border border-[#382721] bg-[#FCF9F6]/70 px-5 text-xs font-semibold tracking-wider text-[#382721] uppercase transition-colors hover:bg-[#382721] hover:text-[#FCF9F6] sm:inline-flex"
            >
              Inquire Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D8C5B6] bg-[#FCF9F6] text-[#31231E] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#E3D5C9] bg-[#FCF9F6] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                { label: 'Our Story', href: '#story' },
                { label: 'Dietary & Allergy Care', href: '#dietary' },
                { label: 'Signature Bakes', href: '#specialties' },
                { label: 'Order Policies', href: '#policies' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#31231E] hover:bg-[#F3EAE2]"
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
              className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#382721] text-sm font-semibold text-[#FCF9F6]"
            >
              Request a Custom Bake
            </button>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO — Soft Blush-Stone Luxury Split (Inspired by Image 3!) */}
        <section
          id="top"
          className="bg-gradient-to-b from-[#EAE0D7] via-[#EFE6DE] to-[#F5EDE6] py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#7D5D49] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>By Hannah Hofrichter • Est. 2016</span>
                </p>

                <h1 className="font-playfair mt-4 text-4xl leading-[1.08] font-semibold text-[#31231E] sm:text-6xl">
                  Sweet Moments
                  <br />
                  <span className="italic font-normal text-[#7B5741]">Start Here.</span>
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-[#5B4840]">
                  Celebration cakes, braided family challah, morning pastries, and allergen-safe
                  bakes tailored exclusively to your gathering—crafted by hand in Mendota Heights.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#382721] px-7 text-sm font-semibold text-[#FCF9F6] shadow-[0_14px_30px_-14px_rgba(49,35,30,0.6)] transition-colors hover:bg-[#4F3830]"
                  >
                    Request a Custom Bake
                  </button>
                  <button
                    type="button"
                    onClick={() => onInquireCategory('Custom Cake')}
                    className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#8E715D] bg-[#FCF9F6]/65 px-6 text-sm font-semibold text-[#31231E] transition-colors hover:bg-[#FCF9F6]"
                  >
                    Inquire About Cakes
                  </button>
                </div>

                <p className="mt-6 text-xs font-medium text-[#6F5A4F]">
                  1627 Pamela Ln, Mendota Heights • Local Pickup Only • Closed Saturdays
                </p>
              </div>

              <div className="lg:col-span-6">
                <figure className="mx-auto max-w-md lg:max-w-lg">
                  <div className="overflow-hidden rounded-[2.25rem] border border-white/80 bg-[#FCF9F6] p-3 shadow-[0_30px_70px_-36px_rgba(49,35,30,0.4)]">
                    <div className="aspect-square overflow-hidden rounded-[1.75rem]">
                      <img
                        src="/images/german-chocolate-cake.jpg"
                        alt="Homemade German Chocolate Cake"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center text-xs text-[#6F5A4F]">
                    Scratch-made German Chocolate Cake — custom-adapted for birthdays &amp; dietary
                    needs
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Asymmetric Editorial Story Split (Image 3 Band 2!) */}
        <section id="story" className="bg-[#FCF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="block text-xs font-semibold tracking-[0.22em] text-[#8E6A52] uppercase">
                  — Our Heritage
                </span>
                <h2 className="font-playfair mt-3 text-3xl leading-tight font-semibold text-[#31231E] sm:text-4xl">
                  Braided with Family Tradition, Tailored for Today
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5B4840] sm:text-base">
                  Hannah Hofrichter learned the rhythm of homemade dough baking weekly challah with
                  her mom and grandmother. After launching Proof Home Bakery in 2016 baking
                  sandwich loaves for her husband and neighbors in Mendota Heights, she grew by
                  saying &ldquo;yes&rdquo; to heartfelt dietary and allergy-friendly bakes.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onInquireCategory('Challah')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#382721] px-6 text-xs font-semibold tracking-wider text-[#382721] uppercase transition-colors hover:bg-[#382721] hover:text-[#FCF9F6]"
                  >
                    <span>Inquire About Challah &amp; Breads</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#E5D7CA] bg-[#F5EDE6] p-2.5 shadow-[0_24px_54px_-32px_rgba(49,35,30,0.3)]">
                  <div className="aspect-square overflow-hidden rounded-[1.5rem]">
                    <img
                      src="/images/honey-zaatar-chellah.jpg"
                      alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Soft Rounded Pillar Cards — Warm Latte Featured Card + 2 Porcelain Cards (Image 3 Signature!) */}
            <div id="dietary" className="mt-14 grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] bg-[#C5AA93] p-6 text-[#2B1D16] shadow-xs">
                <p className="text-[11px] font-bold tracking-widest uppercase opacity-80">
                  Our Specialty
                </p>
                <h3 className="font-playfair mt-1.5 text-xl font-semibold">
                  Allergy &amp; Dietary Bespoke
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#35241C]">
                  Gluten-Free, Dairy-Free, Vegan, Keto, Paleo, and single-ingredient eliminations
                  crafted without sacrificing texture or joy.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {DIETARY_HIGHLIGHTS.slice(0, 4).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onSelectDietary(d.formOption)}
                      className="rounded-full bg-[#FCF9F6]/90 px-3 py-1 text-[11px] font-semibold text-[#31231E] transition-colors hover:bg-[#382721] hover:text-[#FCF9F6]"
                    >
                      {d.title}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => onSelectDietary('Other')}
                    className="rounded-full bg-[#382721] px-3 py-1 text-[11px] font-semibold text-[#FCF9F6]"
                  >
                    + Custom Allergy
                  </button>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-[#EAE0D6] bg-[#F7F1EB] p-6">
                <p className="text-[11px] font-bold tracking-widest text-[#8E6A52] uppercase">
                  Never Shelf Stock
                </p>
                <h3 className="font-playfair mt-1.5 text-xl font-semibold text-[#31231E]">
                  Made Fresh to Order
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B4840]">
                  Every cake, loaf, and batch of pastries is quoted individually and baked
                  specifically for your celebration date.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-[#EAE0D6] bg-[#F7F1EB] p-6">
                <p className="text-[11px] font-bold tracking-widest text-[#8E6A52] uppercase">
                  Mendota Heights
                </p>
                <h3 className="font-playfair mt-1.5 text-xl font-semibold text-[#31231E]">
                  Local Pickup Hours
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5B4840]">
                  1627 Pamela Ln (no delivery). Sun–Thu 10 AM–10 PM, Fri 10 AM–4 PM.{' '}
                  <strong className="text-[#8F3A20]">Closed Saturdays.</strong>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Signature Creations Lookbook (Image 3 Soft Rounded Cards!) */}
        <section
          id="specialties"
          className="border-t border-[#EAE0D6] bg-[#FCF9F6] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-playfair text-3xl font-semibold text-[#31231E] sm:text-4xl">
                From Hannah&rsquo;s Kitchen
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5B4840]">
                Browse recent favorites—tap any creation to pre-select it in the custom bake form
                below.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {V4_LOOKBOOK_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-[1.75rem] border border-[#E8DDD3] bg-[#F4ECE4]/75 p-3.5 transition-shadow hover:shadow-[0_18px_38px_-26px_rgba(49,35,30,0.35)]"
                >
                  <div className="mb-2.5 flex items-center justify-between px-1">
                    <span className="rounded-full bg-[#7F6250] px-3 py-0.5 text-[10px] font-semibold tracking-wider text-[#FCF9F6] uppercase">
                      {item.tag}
                    </span>
                    <span className="text-[11px] font-medium text-[#756158]">Custom Quote</span>
                  </div>

                  <div className="aspect-square overflow-hidden rounded-[1.25rem] bg-[#FCF9F6]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                    <h3 className="font-playfair text-lg font-semibold text-[#31231E]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#5B4840]">
                      {item.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onInquireCategory(item.itemType, item.dietary)}
                      className="mt-4 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-[#382721] text-xs font-semibold text-[#FCF9F6] transition-colors hover:bg-[#523A32]"
                    >
                      <span>Inquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Inquiry Form (V4 Editorial Luxe Theme) */}
        <InquiryForm preselection={preselection} theme="v4" />

        {/* SECTION 5: Order Policies */}
        <section id="policies" className="border-t border-[#E4D6CA] bg-[#FCF9F6] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-center text-2xl font-semibold text-[#31231E] sm:text-3xl">
              Custom Order &amp; Deposit Policies
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {ORDER_POLICIES.map((p) => (
                <div
                  key={p.id}
                  className="rounded-[1.5rem] border border-[#E8DDD3] bg-[#F7F1EB] p-6"
                >
                  <h3 className="font-playfair text-lg font-semibold text-[#31231E]">{p.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#8E6A52]">{p.summary}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B4840]">{p.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#2C1E19] text-[#EFE5DC]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <ProofLogo size="md" className="ring-white/20" />
            <div>
              <p className="font-playfair text-lg font-semibold italic text-white">
                {BUSINESS_INFO.name}
              </p>
              <p className="text-xs text-[#C8B6A9]">
                <MapPin className="mr-1 inline h-3.5 w-3.5" />
                {BUSINESS_INFO.fullAddress} • Sun–Thu 10–10 • Fri 10–4 • Closed Sat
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
              <MessageCircle className="h-3.5 w-3.5" />
              Facebook
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 px-4 text-xs font-semibold text-white hover:bg-white/10"
            >
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 bg-[#201511] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#C8B6A9] md:py-3">
          © {new Date().getFullYear()} Proof Home Bakery • Concept prototype built for Proof Home
          Bakery • Mendota Heights, MN
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3D5C9] bg-[#FCF9F6]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="col-span-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#382721] px-3 text-xs font-semibold text-[#FCF9F6]"
          >
            Request a Custom Bake
          </button>
          <button
            type="button"
            onClick={onOpenHours}
            className="col-span-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#D8C5B6] bg-[#F4ECE4] px-3 text-xs font-semibold text-[#31231E]"
          >
            <Clock className="h-3.5 w-3.5 text-[#7A5944]" />
            Hours &amp; Pickup
          </button>
        </div>
      </div>
    </div>
  )
}
