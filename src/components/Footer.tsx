import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { BUSINESS_INFO, NAV_LINKS } from '../data/bakeryData'
import { BakeryEmblem } from './Header'

export function Footer() {
  return (
    <footer className="bg-[#241710] text-[#F3EAD9]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3 text-[#FAF5EC]">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#36241B] text-[#D9A760] ring-1 ring-[#FAF5EC]/15">
                <BakeryEmblem className="h-8 w-8" />
              </span>
              <div>
                <span className="block font-serif text-xl font-semibold">{BUSINESS_INFO.name}</span>
                <span className="block text-xs tracking-wider text-[#C7B4A0] uppercase">
                  By {BUSINESS_INFO.owner} • Est. {BUSINESS_INFO.established}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8C7B4]">
              One-woman bespoke cottage bakery in Mendota Heights, Minnesota. Traditional challah,
              celebration cakes, breakfast pastries, and custom dietary &amp; allergy-friendly bakes
              made fresh to order.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#FAF5EC]/20 bg-[#322118] px-4 py-2 text-xs font-semibold text-[#FAF5EC] transition-colors hover:border-[#D9A760] hover:text-[#F6E9D2]"
              >
                <MessageCircle className="h-4 w-4 text-[#D9A760]" />
                Facebook
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#FAF5EC]/20 bg-[#322118] px-4 py-2 text-xs font-semibold text-[#FAF5EC] transition-colors hover:border-[#D9A760] hover:text-[#F6E9D2]"
              >
                <Instagram className="h-4 w-4 text-[#D9A760]" />
                Instagram
              </a>
            </div>
          </div>

          {/* Pickup & Hours */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-[#FAF5EC]">Pickup &amp; Hours</h3>
            <div className="mt-4 space-y-3 text-sm text-[#D8C7B4]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A760]" />
                <span>
                  <strong className="font-semibold text-[#FAF5EC]">
                    {BUSINESS_INFO.fullAddress}
                  </strong>
                  <span className="block text-xs text-[#BDA995]">
                    {BUSINESS_INFO.pickupNote}
                  </span>
                </span>
              </p>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A760]" />
                <dl className="w-full space-y-1.5 text-sm">
                  {BUSINESS_INFO.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-3">
                      <dt className="text-[#D8C7B4]">{row.days}</dt>
                      <dd
                        className={
                          row.closed
                            ? 'font-semibold text-[#E88C6B]'
                            : 'font-medium text-[#FAF5EC]'
                        }
                      >
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#FAF5EC]">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#D8C7B4]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 transition-colors hover:text-[#D9A760]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#inquire"
                  className="inline-block py-0.5 font-semibold text-[#E89B7E] transition-colors hover:text-[#F6E9D2]"
                >
                  Request a Custom Bake →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAF5EC]/12 pt-6 text-xs text-[#C7B4A0] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Baked fresh to order in Mendota Heights, Minnesota •{' '}
            <span className="text-[#E88C6B]">Closed Saturdays</span>
          </p>
        </div>
      </div>

      {/* Discreet, removable prototype preview banner (extra mobile bottom padding clears the sticky mobile action bar) */}
      <div className="border-t border-[#FAF5EC]/10 bg-[#1B110B] px-4 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] text-center text-[11px] tracking-wide text-[#BDA995] md:py-3">
        <p className="mx-auto max-w-6xl">
          Concept prototype built for Proof Home Bakery • Mendota Heights, MN
        </p>
      </div>
    </footer>
  )
}
