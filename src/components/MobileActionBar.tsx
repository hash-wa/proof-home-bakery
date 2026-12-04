import { Clock, Sparkles } from 'lucide-react'

interface MobileActionBarProps {
  onRequestBake: () => void
  onViewHours: () => void
}

export function MobileActionBar({ onRequestBake, onViewHours }: MobileActionBarProps) {
  return (
    <div
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DFCBB0] bg-[#FFFDF9]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(43,29,21,0.22)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-12 gap-2">
        <a
          href="#inquire"
          onClick={(e) => {
            e.preventDefault()
            onRequestBake()
          }}
          className="col-span-7 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#B25434] px-3.5 text-[13px] font-semibold text-[#FFFDF9] shadow-xs transition-colors active:bg-[#934227]"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Request a Custom Bake</span>
        </a>

        <a
          href="#pickup-hours"
          onClick={(e) => {
            e.preventDefault()
            onViewHours()
          }}
          className="col-span-5 inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#D8C5AB] bg-[#FAF5EC] px-3 text-[13px] font-semibold text-[#2B1D15] transition-colors active:bg-[#F3EAD9]"
        >
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#B25434]" />
          <span className="truncate">Hours &amp; Pickup</span>
        </a>
      </div>
    </div>
  )
}
