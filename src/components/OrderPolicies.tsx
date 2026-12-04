import { Clock, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { ORDER_POLICIES, type PolicyItem } from '../data/bakeryData'

function PolicyIcon({ icon }: { icon: PolicyItem['icon'] }) {
  switch (icon) {
    case 'clock':
      return <Clock className="h-5 w-5" />
    case 'sparkles':
      return <Sparkles className="h-5 w-5" />
    case 'shield':
      return <ShieldCheck className="h-5 w-5" />
    case 'mapPin':
      return <MapPin className="h-5 w-5" />
  }
}

export function OrderPolicies() {
  return (
    <section
      id="policies"
      className="border-t border-[#E3D5C1] bg-[#F3EAD9]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wider text-[#B65A3A] uppercase">
            Good to Know Before Ordering
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-tight font-semibold text-[#2F2018] sm:text-4xl">
            Custom Order &amp; Deposit Policies
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C4638]">
            Clear, neighborly policies so your fresh-from-the-oven pickup goes smoothly every time.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12">
          {ORDER_POLICIES.map((policy) => (
            <article
              key={policy.id}
              className="flex flex-col rounded-[1.5rem] border border-[#E3D5C1] bg-[#FFFDF9] p-6 shadow-2xs transition-shadow hover:shadow-sm"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F6E9D2] text-[#B65A3A]">
                  <PolicyIcon icon={policy.icon} />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#2F2018]">
                    {policy.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#4B6A5B]">{policy.summary}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C4638] sm:text-[15px]">
                {policy.details}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
