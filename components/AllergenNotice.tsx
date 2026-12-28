import { ShieldAlert } from 'lucide-react'

interface AllergenNoticeProps {
  title: string
  body: string
  variant?: 'form' | 'footer'
}

export function AllergenNotice({ title, body, variant = 'form' }: AllergenNoticeProps) {
  if (variant === 'footer') {
    return (
      <div className="rounded-2xl border border-[#65DFDF]/30 bg-[#0E2628]/85 p-4 text-left sm:p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#65DFDF]/20 text-[#65DFDF]">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-wider text-[#65DFDF] uppercase">{title}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#D2E8E7]">{body}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <aside
      aria-label={title}
      className="rounded-2xl border-2 border-[#174447]/25 border-l-[6px] border-l-[#174447] bg-[#EAF4F3] p-5 shadow-2xs sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#174447] text-[#65DFDF]">
          <ShieldAlert className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs font-bold tracking-wider text-[#174447] uppercase">
            Important Kitchen Disclosure
          </p>
          <h3 className="mt-0.5 font-serif text-xl font-bold text-[#162C2E]">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#2F4749]">{body}</p>
        </div>
      </div>
    </aside>
  )
}
