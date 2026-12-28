'use client'

import Link from 'next/link'
import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'
import { isSanityConfigured } from '@/sanity/env'

export function StudioClient() {
  if (!isSanityConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7FAF9] px-4 py-12 text-[#162C2E]">
        <div className="w-full max-w-xl rounded-[2rem] border border-[#CFE3E1] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(22,44,46,0.28)] sm:p-10">
          <div className="flex items-center gap-3">
            <img
              src="/images/proof-logo.png"
              alt="Proof Home Bakery official logo"
              className="h-11 w-11 rounded-xl object-cover ring-1 ring-black/10"
            />
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#174447] uppercase">
                Embedded Sanity Studio
              </p>
              <h1 className="font-serif text-2xl font-semibold text-[#162C2E] sm:text-3xl">
                Connect Your Sanity Project
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#3E5557]">
            The live Proof Home Bakery website is running cleanly with fallback seed data. To
            activate Hannah&rsquo;s embedded CMS Studio at <code className="rounded bg-[#EAF4F3] px-1.5 py-0.5 font-mono text-xs text-[#174447]">/studio</code>,
            add your free Sanity project ID and dataset to <code className="rounded bg-[#EAF4F3] px-1.5 py-0.5 font-mono text-xs text-[#174447]">.env.local</code> (and Vercel Environment Variables):
          </p>

          <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#143336] p-4 font-mono text-xs leading-relaxed text-[#DFF5F4]">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production`}
          </pre>

          <ol className="mt-5 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-[#3E5557]">
            <li>
              Create a free project at{' '}
              <a
                href="https://www.sanity.io/manage"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-2"
              >
                sanity.io/manage
              </a>{' '}
              (Free tier).
            </li>
            <li>
              Under <strong>API → CORS Origins</strong>, add your local URL and Vercel domain with{' '}
              <strong>Allow credentials</strong> enabled.
            </li>
            <li>Restart the server or redeploy on Vercel, then revisit <strong>/studio</strong>.</li>
          </ol>

          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-full bg-[#174447] px-6 text-xs font-bold text-white transition-colors hover:bg-[#0F3134]"
            >
              ← Back to Proof Home Bakery
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return <NextStudio config={config} />
}
