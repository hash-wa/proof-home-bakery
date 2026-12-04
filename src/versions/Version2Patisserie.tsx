import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Clock,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  DIETARY_HIGHLIGHTS,
  FROM_HANNAHS_OVEN,
  ORDER_POLICIES,
  type ItemTypeOption,
} from '../data/bakeryData'
import { InquiryForm } from '../components/InquiryForm'
import { ProofLogo } from '../components/ProofLogo'
import type { BakeryVersionProps } from './Version1Cottage'

const V2_FEATURED_TRIO: {
  id: string
  title: string
  description: string
  image: string
  alt: string
  item: ItemTypeOption
}[] = [
  {
    id: 'v2-breads',
    title: 'Artisan Breads & Challah',
    description:
      'Family-recipe hand-braided challah, Honey Za’atar twists, soft sandwich loaves, and tender gluten-free breads.',
    image: '/images/honey-zaatar-chellah.jpg',
    alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
    item: 'Challah',
  },
  {
    id: 'v2-pastries',
    title: 'Sweet & Morning Pastries',
    description:
      'Small-batch Cranberry Orange Scones, hearty Oat Bran Muffins, and warm Baked Donuts made fresh for your table.',
    image: '/images/cranberry-orange-scones.jpg',
    alt: 'Freshly baked Cranberry Orange Scones',
    item: 'Scones / Muffins / Donuts',
  },
  {
    id: 'v2-cakes',
    title: 'Custom Celebration Cakes',
    description:
      'Scratch-baked layer cakes like classic German Chocolate Cake—tailored to your celebration and dietary needs.',
    image: '/images/german-chocolate-cake.jpg',
    alt: 'Homemade German Chocolate Cake',
    item: 'Custom Cake',
  },
]

export function Version2Patisserie({
  preselection,
  onOpenInquiry,
  onOpenHours,
  onInquireCategory,
  onSelectDietary,
}: BakeryVersionProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="font-dm flex min-h-screen flex-col bg-[#F5EFE6] text-[#2B1D15]">
      {/* Sticky Header — Classic Patisserie Style */}
      <header className="sticky top-0 z-40">
        <div className="bg-[#3B261C] px-3 py-2 text-center text-[11.5px] font-medium tracking-wide text-[#F6EFE6] sm:text-xs">
          Baked Fresh to Order • Custom Allergy-Friendly Bakes • Mendota Heights Pickup (Closed
          Saturdays)
        </div>
        <div className="border-b border-[#DDD1BF] bg-[#FAF6F0]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center gap-3">
              <ProofLogo size="sm" />
              <div className="leading-tight">
                <span className="font-playfair block text-lg font-bold tracking-tight text-[#2B1D15] sm:text-xl">
                  {BUSINESS_INFO.name}
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#7A6252] uppercase">
                  Mendota Heights • Est. {BUSINESS_INFO.established}
                </span>
              </div>
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
              <a
                href="#specialties"
                className="text-xs font-semibold tracking-widest text-[#523F33] uppercase transition-colors hover:text-[#2B1D15]"
              >
                Specialties
              </a>
              <a
                href="#dietary"
                className="text-xs font-semibold tracking-widest text-[#523F33] uppercase transition-colors hover:text-[#2B1D15]"
              >
                Allergy-Friendly
              </a>
              <a
                href="#story"
                className="text-xs font-semibold tracking-widest text-[#523F33] uppercase transition-colors hover:text-[#2B1D15]"
              >
                Our Story
              </a>
              <a
                href="#policies"
                className="text-xs font-semibold tracking-widest text-[#523F33] uppercase transition-colors hover:text-[#2B1D15]"
              >
                Policies
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="hidden min-h-[42px] items-center justify-center rounded-full bg-[#5C3A28] px-5 text-xs font-semibold tracking-wider text-[#FFFDF9] uppercase shadow-xs transition-colors hover:bg-[#43291C] sm:inline-flex"
              >
                Order Inquiry
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((p) => !p)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDD1BF] bg-[#FFFDF9] text-[#2B1D15] lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="border-t border-[#DDD1BF] bg-[#FFFDF9] px-4 py-4 lg:hidden">
              <nav className="flex flex-col gap-1">
                {[
                  { label: 'Specialties', href: '#specialties' },
                  { label: 'Allergy-Friendly Options', href: '#dietary' },
                  { label: 'Hannah’s Story & Pickup', href: '#story' },
                  { label: 'Order Policies', href: '#policies' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#2B1D15] hover:bg-[#F5EFE6]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenInquiry()
                }}
                className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#5C3A28] px-5 text-sm font-semibold text-[#FFFDF9]"
              >
                Request a Custom Bake
              </button>
            </div>
          )}
        </div>
      </header>

      <main id="main-content" className="flex-1">
        {/* HERO — Centered Editorial Card Flanked by Real Bakery Photography */}
        <section id="top" className="relative overflow-hidden bg-[#ECE3D5] py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              {/* Left Flanking Photo (Desktop) */}
              <div className="hidden lg:col-span-3 lg:block">
                <div className="overflow-hidden rounded-2xl border-4 border-[#FFFDF9] bg-[#FFFDF9] shadow-[0_18px_40px_-24px_rgba(43,29,21,0.35)]">
                  <div className="aspect-square overflow-hidden rounded-xl">
                    <img
                      src="/images/honey-zaatar-chellah.jpg"
                      alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Centered Framed Patisserie Welcome Card */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#DDD1BF] bg-[#FFFDF9]/96 px-6 py-9 text-center shadow-[0_24px_60px_-30px_rgba(43,29,21,0.32)] sm:px-10 sm:py-12">
                  <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#F5EFE6] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#6B442E] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>By Hannah Hofrichter • Est. 2016</span>
                  </div>

                  <h1 className="font-playfair mt-4 text-3xl leading-[1.12] font-bold text-[#2B1D15] sm:text-5xl">
                    Freshly Baked,
                    <br />
                    <span className="italic font-normal text-[#6B442E]">Just for You.</span>
                  </h1>

                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#523F33] sm:text-base">
                    Traditional braided challah, celebration cakes, scones, and custom
                    allergy-friendly treats—baked from scratch to order in Mendota Heights, never
                    sitting on a shelf.
                  </p>

                  <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={onOpenInquiry}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#5C3A28] px-7 text-sm font-semibold tracking-wide text-[#FFFDF9] shadow-sm transition-colors hover:bg-[#43291C]"
                    >
                      Request a Custom Bake
                    </button>
                    <a
                      href="#specialties"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#CBBBA4] bg-[#FAF6F0] px-6 text-sm font-semibold text-[#2B1D15] transition-colors hover:bg-[#EFE6D8]"
                    >
                      Explore Specialties
                    </a>
                  </div>

                  <p className="mt-5 text-xs font-medium text-[#715E51]">
                    Local Pickup Only: 1627 Pamela Ln, Mendota Heights • Closed Saturdays
                  </p>
                </div>
              </div>

              {/* Right Flanking Photo (Desktop) */}
              <div className="hidden lg:col-span-3 lg:block">
                <div className="overflow-hidden rounded-2xl border-4 border-[#FFFDF9] bg-[#FFFDF9] shadow-[0_18px_40px_-24px_rgba(43,29,21,0.35)]">
                  <div className="aspect-square overflow-hidden rounded-xl">
                    <img
                      src="/images/german-chocolate-cake.jpg"
                      alt="Homemade German Chocolate Cake"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile 2-Photo Preview Row directly below Welcome Card */}
            <div className="mt-5 grid grid-cols-2 gap-3 lg:hidden">
              <div className="overflow-hidden rounded-2xl border-2 border-[#FFFDF9] bg-[#FFFDF9] shadow-xs">
                <div className="aspect-square">
                  <img
                    src="/images/honey-zaatar-chellah.jpg"
                    alt="Honey Za'atar Braided Challah by Proof Home Bakery"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-[#FFFDF9] bg-[#FFFDF9] shadow-xs">
                <div className="aspect-square">
                  <img
                    src="/images/german-chocolate-cake.jpg"
                    alt="Homemade German Chocolate Cake"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: "Why Choose Proof?" — Classic 3-Column Patisserie Card Grid */}
        <section id="specialties" className="bg-[#FAF6F0] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#7A553E] uppercase">
                Made Fresh to Order • Custom Quoted
              </p>
              <h2 className="font-playfair mt-2 text-3xl font-bold text-[#2B1D15] sm:text-4xl">
                Why Choose Proof Home Bakery?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#523F33] sm:text-base">
                Every loaf, pastry batch, and layer cake is tailored to your household&rsquo;s
                flavors and dietary needs—with no mass-produced storefront stock.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {V2_FEATURED_TRIO.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] shadow-[0_14px_30px_-24px_rgba(43,29,21,0.3)]"
                >
                  <div className="p-3 pb-0">
                    <div className="aspect-square overflow-hidden rounded-xl bg-[#F5EFE6]">
                      <img
                        src={card.image}
                        alt={card.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-5 text-center">
                    <h3 className="font-playfair text-xl font-bold text-[#2B1D15]">{card.title}</h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#523F33]">
                      {card.description}
                    </p>
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onInquireCategory(card.item)}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#5C3A28] px-6 text-xs font-semibold tracking-wider text-[#FFFDF9] uppercase transition-colors hover:bg-[#43291C]"
                      >
                        <span>Inquire About This</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Dietary & Gluten-Free Sufganiyot Spotlight */}
        <section id="dietary" className="border-y border-[#E2D6C5] bg-[#EFE6D8] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-8 rounded-3xl border border-[#DDD1BF] bg-[#FFFDF9] p-6 shadow-xs sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FAF6F0] p-2">
                  <div className="aspect-square overflow-hidden rounded-xl">
                    <img
                      src="/images/sufganiyot-sans-gluten.jpg"
                      alt="Gluten-Free Sufganiyot jelly donuts"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#7A553E] uppercase">
                  Allergy &amp; Dietary Specialties
                </p>
                <h2 className="font-playfair mt-2 text-3xl font-bold text-[#2B1D15] sm:text-4xl">
                  Bespoke Baking for Every Table
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#523F33] sm:text-base">
                  From celiac-friendly holiday favorites like <strong>Gluten-Free Sufganiyot</strong>{' '}
                  to dairy-free cakes and single-ingredient eliminations, Hannah re-crafts recipes
                  so texture and flavor always come first. Tap any dietary option to pre-fill your
                  request:
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {DIETARY_HIGHLIGHTS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectDietary(item.formOption)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D4C3AE] bg-[#FAF6F0] px-4 py-2 text-xs font-semibold text-[#2B1D15] transition-colors hover:border-[#5C3A28] hover:bg-[#5C3A28] hover:text-[#FFFDF9]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onInquireCategory('Other / Custom Request', 'Gluten-Free')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#5C3A28] px-6 text-xs font-semibold tracking-wider text-[#FFFDF9] uppercase transition-colors hover:bg-[#43291C]"
                  >
                    <span>Inquire About Gluten-Free Bakes</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: "Visit & Meet Hannah" Split + From Hannah's Oven Collage (Image 1 Layout!) */}
        <section id="story" className="bg-[#FAF6F0] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#7A553E] uppercase">
                  About Proof Home Bakery
                </p>
                <h2 className="font-playfair mt-2 text-3xl font-bold text-[#2B1D15] sm:text-4xl">
                  Meet Hannah &amp; Pick Up Locally
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#523F33] sm:text-base">
                  Hannah Hofrichter grew up braiding weekly challah alongside her mom and
                  grandmother. What began in 2016 baking homemade sandwich breads for her husband
                  and Mendota Heights neighbors grew through word-of-mouth into a beloved cottage
                  bakery specializing in custom dietary and allergy-friendly bakes.
                </p>

                <div className="mt-6 space-y-2.5 rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] p-4 text-sm text-[#523F33]">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5C3A28]" />
                    <span>
                      <strong className="text-[#2B1D15]">{BUSINESS_INFO.fullAddress}</strong> —
                      Local pickup only (no delivery)
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5C3A28]" />
                    <span>
                      Sun–Thu 10 AM–10 PM • Fri 10 AM–4 PM •{' '}
                      <strong className="text-[#9E3D22]">Closed Saturdays</strong>
                    </span>
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#5C3A28] px-6 text-xs font-semibold tracking-wider text-[#FFFDF9] uppercase hover:bg-[#43291C]"
                  >
                    Request Your Bake
                  </button>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D4C3AE] bg-[#FFFDF9] px-5 text-xs font-semibold text-[#2B1D15] hover:bg-[#EFE6D8]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#5C3A28]" />
                    Facebook Page
                  </a>
                </div>
              </div>

              {/* Right: "From Hannah's Oven" 3-Photo Editorial Collage */}
              <div className="lg:col-span-7">
                <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7A553E] uppercase">
                  From Hannah&rsquo;s Oven — Recent Morning Bakes
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {FROM_HANNAHS_OVEN.map((bake) => (
                    <figure
                      key={bake.id}
                      className="overflow-hidden rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] p-2 shadow-2xs"
                    >
                      <div className="aspect-square overflow-hidden rounded-xl bg-[#F5EFE6]">
                        <img
                          src={bake.src}
                          alt={bake.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="px-1.5 pb-1 pt-2.5 text-center">
                        <p className="font-playfair text-sm font-bold text-[#2B1D15]">
                          {bake.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#715E51]">
                          {bake.note}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Interactive Inquiry Form (V2 Classic Patisserie Theme) */}
        <InquiryForm preselection={preselection} theme="v2" />

        {/* SECTION 6: Order Policies Strip */}
        <section id="policies" className="border-t border-[#DDD1BF] bg-[#FAF6F0] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-center text-2xl font-bold text-[#2B1D15] sm:text-3xl">
              Custom Order &amp; Deposit Policies
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ORDER_POLICIES.map((p) => (
                <article
                  key={p.id}
                  className="rounded-2xl border border-[#E2D6C5] bg-[#FFFDF9] p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-[#6B442E]" />
                  <h3 className="font-playfair mt-3 text-lg font-bold text-[#2B1D15]">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#523F33]">{p.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#2B1D15] text-[#EFE6D8]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <ProofLogo size="md" className="ring-white/20" />
            <div>
              <p className="font-playfair text-lg font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="text-xs text-[#CBBBA8]">
                {BUSINESS_INFO.fullAddress} • Sun–Thu 10–10, Fri 10–4, Closed Sat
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
        <div className="border-t border-white/10 bg-[#1F140E] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] text-[#CBBBA8] md:py-3">
          © {new Date().getFullYear()} Proof Home Bakery • Concept prototype built for Proof Home
          Bakery • Mendota Heights, MN
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DDD1BF] bg-[#FFFDF9]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(43,29,21,0.22)] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="col-span-7 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#5C3A28] px-3 text-xs font-semibold text-[#FFFDF9]"
          >
            Request a Custom Bake
          </button>
          <button
            type="button"
            onClick={onOpenHours}
            className="col-span-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#D4C3AE] bg-[#FAF6F0] px-3 text-xs font-semibold text-[#2B1D15]"
          >
            <Clock className="h-3.5 w-3.5 text-[#5C3A28]" />
            Hours &amp; Pickup
          </button>
        </div>
      </div>
    </div>
  )
}
