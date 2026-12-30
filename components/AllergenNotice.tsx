import { Info } from 'lucide-react'

interface AllergenNoticeProps {
  title: string
  body: string
  cottageFoodNotice?: string
  variant?: 'form' | 'footer'
}

export function AllergenNotice({
  title,
  body,
  cottageFoodNotice,
  variant = 'form',
}: AllergenNoticeProps) {
  if (variant === 'footer') {
    return (
      <aside
        aria-label={title}
        className="border-l-2 border-[#65DFDF]/75 pl-4 text-xs leading-relaxed text-[#C2DCDA]"
      >
        <p className="font-semibold text-white">{title}</p>
        <p className="mt-1">{body}</p>
        {cottageFoodNotice && (
          <p className="mt-1.5 text-[11px] text-[#9BC1BF]">{cottageFoodNotice}</p>
        )}
      </aside>
    )
  }

  return (
    <aside
      aria-label={title}
      className="border-l-2 border-[#174447] bg-[#F2F8F7] px-5 py-4 text-[#2C4446]"
    >
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174447]" aria-hidden="true" />
        <div className="space-y-1.5 text-xs leading-relaxed sm:text-[13px]">
          <p className="font-bold tracking-wide text-[#162C2E]">{title}</p>
          <p>{body}</p>
          {cottageFoodNotice && (
            <p className="pt-1 text-[11.5px] text-[#4C6567]">{cottageFoodNotice}</p>
          )}
        </div>
      </div>
    </aside>
  )
}
