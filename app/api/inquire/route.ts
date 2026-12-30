import { NextResponse, type NextRequest } from 'next/server'
import {
  formatDietarySummary,
  formatShortDate,
  type BakeInquiryPayloadInput,
} from '@/lib/inquiryDelivery'

const NTFY_BASE_URL = 'https://ntfy.sh'
const DEFAULT_NTFY_TOPIC = 'proof-bakery-alerts-9823'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const PLACEHOLDER_WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'

function getServerDeliveryConfig() {
  // Server-only env vars preferred; falls back to legacy NEXT_PUBLIC_* during migration
  const rawTopic = (process.env.NTFY_TOPIC || process.env.NEXT_PUBLIC_NTFY_TOPIC)?.trim()
  const ntfyTopic = rawTopic ? rawTopic : DEFAULT_NTFY_TOPIC

  const rawKey = (process.env.WEB3FORMS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_KEY)?.trim()
  const web3FormsKey = rawKey ? rawKey : PLACEHOLDER_WEB3FORMS_KEY

  return {
    ntfyTopic,
    web3FormsKey,
    hasLiveWeb3FormsKey: web3FormsKey !== PLACEHOLDER_WEB3FORMS_KEY,
  }
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/[^\x20-\x7E]/g, '').trim()
}

function isSaturdayDate(isoDate: string): boolean {
  if (!isoDate) return false
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return false
  return new Date(y, m - 1, d).getDay() === 6
}

function buildInquiryEmailSubject(name: string, selectedCategory: string): string {
  const cleanName = name.trim() || 'Website Visitor'
  const categoryLabel = selectedCategory.trim() || 'Custom Bake'
  return `New Custom Bake Request from ${cleanName} — ${categoryLabel}`
}

function buildNtfyTitle(name: string): string {
  const cleanName = sanitizeHeaderValue(name) || 'Website Visitor'
  return `New Custom Bake Inquiry: ${cleanName}`
}

function buildNtfyBody(input: BakeInquiryPayloadInput): string {
  const contactParts = [
    `Prefers ${input.preferredContact}`,
    input.phone.trim() ? input.phone.trim() : null,
    input.email.trim() ? input.email.trim() : null,
  ].filter(Boolean)

  const categoryLabel = input.selectedCategory.trim() || 'Custom Request'
  const dietaryLabel = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const pickupLabel = formatShortDate(input.pickupDate)

  const lines = [
    `Customer: ${input.name.trim()}`,
    `Contact: ${contactParts.join(' | ')}`,
    `Category: ${categoryLabel}`,
    `Dietary: ${dietaryLabel}`,
    `Pickup: ${pickupLabel}${input.servings.trim() ? ` (${input.servings.trim()})` : ''}`,
  ]

  if (input.notes.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`)
  }

  return lines.join('\n')
}

function buildWeb3FormsPayload(
  input: BakeInquiryPayloadInput,
  web3FormsKey: string,
): Record<string, string | boolean> {
  const dietarySummary = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const categorySummary = input.selectedCategory.trim() || 'Custom Bake'
  const pickupDisplay = formatShortDate(input.pickupDate)

  const formattedMessage = [
    `Customer: ${input.name.trim()}`,
    `Preferred Contact: ${input.preferredContact}`,
    input.phone.trim() ? `Phone: ${input.phone.trim()}` : null,
    input.email.trim() ? `Email: ${input.email.trim()}` : null,
    `Category Requested: ${categorySummary}`,
    `Dietary / Allergy Needs: ${dietarySummary}`,
    `Desired Pickup Date: ${pickupDisplay}`,
    `Approx. Servings / Quantity: ${input.servings.trim()}`,
    input.notes.trim() ? `Flavor & Design Notes:\n${input.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const payload: Record<string, string | boolean> = {
    access_key: web3FormsKey,
    subject: buildInquiryEmailSubject(input.name, categorySummary),
    from_name: 'Proof Home Bakery Website',
    name: input.name.trim(),
    email: input.email.trim() || 'no-email-provided@proofhomebakery.local',
    phone: input.phone.trim() || 'Not provided',
    preferred_contact: input.preferredContact,
    category: categorySummary,
    dietary_needs: dietarySummary,
    pickup_date: pickupDisplay,
    servings_quantity: input.servings.trim(),
    flavor_design_notes: input.notes.trim() || 'None provided',
    message: formattedMessage,
    botcheck: false,
  }

  if (input.email.trim()) {
    payload.replyto = input.email.trim()
  }

  return payload
}

async function sendNtfyNotification(
  input: BakeInquiryPayloadInput,
  ntfyTopic: string,
): Promise<boolean> {
  const response = await fetch(`${NTFY_BASE_URL}/${encodeURIComponent(ntfyTopic)}`, {
    method: 'POST',
    headers: {
      Title: buildNtfyTitle(input.name),
      Tags: 'bread,sparkles',
      Priority: 'high',
      'Content-Type': 'text/plain; charset=utf-8',
    },
    body: buildNtfyBody(input),
  })

  if (!response.ok) {
    throw new Error(`ntfy.sh responded with status ${response.status}`)
  }

  return true
}

async function sendWeb3FormsEmail(
  input: BakeInquiryPayloadInput,
  web3FormsKey: string,
  hasLiveWeb3FormsKey: boolean,
): Promise<boolean> {
  if (!hasLiveWeb3FormsKey) {
    return false
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(buildWeb3FormsPayload(input, web3FormsKey)),
  })

  let result: { success?: boolean; message?: string } | null = null
  try {
    result = (await response.json()) as { success?: boolean; message?: string }
  } catch {
    result = null
  }

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || `Web3Forms responded with status ${response.status}`)
  }

  return true
}

function clampText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLen)
}

export async function POST(req: NextRequest) {
  try {
    const raw = (await req.json()) as Partial<BakeInquiryPayloadInput>

    // Silently neutralize honeypot bot submissions or sub-second automated POSTs
    if (raw?.botcheck === true) {
      return NextResponse.json({ succeeded: true, ntfySent: false, emailSent: false })
    }

    if (
      typeof raw?.formLoadedAt === 'number' &&
      Number.isFinite(raw.formLoadedAt) &&
      Date.now() - raw.formLoadedAt < 1200
    ) {
      return NextResponse.json({ succeeded: true, ntfySent: false, emailSent: false })
    }

    const input: BakeInquiryPayloadInput = {
      name: clampText(raw?.name, 120),
      email: clampText(raw?.email, 160),
      phone: clampText(raw?.phone, 40),
      preferredContact:
        raw?.preferredContact === 'Email' || raw?.preferredContact === 'Facebook Message'
          ? raw.preferredContact
          : 'Text',
      selectedCategory: clampText(raw?.selectedCategory, 120),
      dietaryNeeds: Array.isArray(raw?.dietaryNeeds)
        ? raw.dietaryNeeds
            .filter((item): item is string => typeof item === 'string' && Boolean(item.trim()))
            .slice(0, 20)
            .map((item) => item.trim().slice(0, 60))
        : [],
      otherDietaryText: clampText(raw?.otherDietaryText, 300),
      pickupDate: clampText(raw?.pickupDate, 20),
      servings: clampText(raw?.servings, 160),
      notes: clampText(raw?.notes, 2000),
      botcheck: false,
    }

    if (
      !input.name ||
      (!input.email && !input.phone) ||
      !input.selectedCategory ||
      !/^\d{4}-\d{2}-\d{2}$/.test(input.pickupDate) ||
      !input.servings
    ) {
      return NextResponse.json(
        { succeeded: false, message: 'Missing or invalid custom bake inquiry fields.' },
        { status: 400 },
      )
    }

    if (isSaturdayDate(input.pickupDate)) {
      return NextResponse.json(
        { succeeded: false, message: 'Proof Home Bakery is closed on Saturdays.' },
        { status: 400 },
      )
    }

    const config = getServerDeliveryConfig()

    const [ntfyOutcome, emailOutcome] = await Promise.allSettled([
      sendNtfyNotification(input, config.ntfyTopic),
      sendWeb3FormsEmail(input, config.web3FormsKey, config.hasLiveWeb3FormsKey),
    ])

    const ntfySent = ntfyOutcome.status === 'fulfilled' && ntfyOutcome.value === true
    const emailSent = emailOutcome.status === 'fulfilled' && emailOutcome.value === true
    const succeeded = ntfySent || emailSent

    if (!succeeded) {
      return NextResponse.json(
        {
          succeeded: false,
          ntfySent: false,
          emailSent: false,
          message: 'Unable to deliver inquiry right now.',
        },
        { status: 502 },
      )
    }

    return NextResponse.json({
      succeeded: true,
      ntfySent,
      emailSent,
    })
  } catch (err) {
    console.error('[API /api/inquire] Submission failed:', err)
    return NextResponse.json(
      { succeeded: false, message: 'Invalid inquiry request.' },
      { status: 400 },
    )
  }
}
