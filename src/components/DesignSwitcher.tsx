import { useState } from 'react'
import { Check, ChevronDown, ChevronUp, Link2, Palette } from 'lucide-react'
import { DESIGN_VERSIONS, type DesignVersionId } from '../data/bakeryData'

interface DesignSwitcherProps {
  activeVersion: DesignVersionId
  onSelectVersion: (id: DesignVersionId) => void
}

export function DesignSwitcher({ activeVersion, onSelectVersion }: DesignSwitcherProps) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const current = DESIGN_VERSIONS.find((v) => v.id === activeVersion) ?? DESIGN_VERSIONS[0]

  const handleCopyShareLink = async () => {
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('v', activeVersion.replace('v', ''))
      await navigator.clipboard.writeText(url.toString())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      aria-label="Client design concept switcher"
      className="fixed bottom-[4.75rem] left-3 z-50 flex flex-col items-start md:bottom-5 md:left-auto md:right-5 md:items-end"
    >
      {open && (
        <div className="mb-2.5 w-[min(21rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-white/15 bg-[#1B1715]/96 text-[#FAF6F0] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-[#65DFDF] uppercase">
                Client Preview Studio
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                Compare 5 Bakery Concepts
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-[11px] font-semibold text-white/90 transition-colors hover:bg-white/15"
              title="Copy direct link to this version"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#65DFDF]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3 w-3" />
                  <span>Share {current.shortCode}</span>
                </>
              )}
            </button>
          </div>

          <div className="max-h-[58vh] space-y-1.5 overflow-y-auto p-2.5">
            {DESIGN_VERSIONS.map((version) => {
              const isSelected = version.id === activeVersion
              return (
                <button
                  key={version.id}
                  type="button"
                  onClick={() => {
                    onSelectVersion(version.id)
                    setOpen(false)
                  }}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`flex w-full items-start gap-3 rounded-xl border p-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-[#65DFDF]/65 bg-white/12 text-white'
                      : 'border-transparent bg-white/[0.03] text-white/85 hover:border-white/15 hover:bg-white/8'
                  }`}
                >
                  <div className="mt-0.5 flex shrink-0 flex-col items-center gap-1.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold ${
                        isSelected
                          ? 'bg-[#65DFDF] text-[#142324]'
                          : 'bg-white/10 text-white/85'
                      }`}
                    >
                      {version.shortCode}
                    </span>
                    <span className="flex items-center gap-0.5" aria-hidden="true">
                      {version.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-2 w-2 rounded-full ring-1 ring-white/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-semibold text-white">
                        {version.name}
                      </span>
                      {isSelected && (
                        <span className="shrink-0 rounded-full bg-[#65DFDF]/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#65DFDF]">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-white/68">
                      {version.tagline}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Compact Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#1B1715]/92 px-3.5 py-2 text-xs font-semibold text-[#FAF6F0] shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:bg-[#29221F] active:scale-[0.98]"
      >
        <Palette className="h-3.5 w-3.5 text-[#65DFDF]" />
        <span>
          {current.shortCode}: <span className="hidden sm:inline">{current.name}</span>
          <span className="sm:hidden">Designs</span>
        </span>
        <span className="rounded-full bg-white/12 px-1.5 py-0.5 text-[10px] text-white/80">
          5
        </span>
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 text-white/70" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 text-white/70" />
        )}
      </button>
    </div>
  )
}
