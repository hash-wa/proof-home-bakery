import type { ContactMethod, DietaryOption, ItemTypeOption } from '../data/bakeryData'

export const NTFY_BASE_URL = 'https://ntfy.sh'
export const DEFAULT_NTFY_TOPIC = 'proof-bakery-alerts-9823'

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
export const PLACEHOLDER_WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY'

export const PLACEHOLDER_BAKERY_PHONE = '+16515550199'

export interface DeliveryConfig {
  ntfyTopic: string
  web3FormsKey: string
  bakeryPhone: string
  hasLiveWeb3FormsKey: boolean
}

export interface BakeInquiryPayloadInput {
  name: string
  email: string
  phone: string
  preferredContact: ContactMethod
  itemTypes: ItemTypeOption[]
  dietaryNeeds: DietaryOption[]
  otherDietaryText: string
  pickupDate: string
  servings: string
  notes: string
  botcheck: boolean
}

export interface InquiryDeliveryResult {
  succeeded: boolean
  ntfySent: boolean
  emailSent: boolean
}

export function getDeliveryConfig(): DeliveryConfig {
  const rawTopic = import.meta.env.NEXT_PUBLIC_NTFY_TOPIC?.trim()
  const ntfyTopic = rawTopic ? rawTopic : DEFAULT_NTFY_TOPIC

  const rawKey = import.meta.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim()
  const web3FormsKey = rawKey ? rawKey : PLACEHOLDER_WEB3FORMS_KEY

  const rawPhone = import.meta.env.NEXT_PUBLIC_BAKERY_PHONE?.trim()
  const bakeryPhone = rawPhone ? rawPhone : PLACEHOLDER_BAKERY_PHONE

  return {
    ntfyTopic,
    web3FormsKey,
    bakeryPhone,
    hasLiveWeb3FormsKey: web3FormsKey !== PLACEHOLDER_WEB3FORMS_KEY,
  }
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return 'Flexible'
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return isoDate
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDietarySummary(
  dietaryNeeds: DietaryOption[],
  otherDietaryText: string,
): string {
  const active = dietaryNeeds.length > 0 ? dietaryNeeds : (['Standard / No Restrictions'] as const)
  const parts = active.map((item) => {
    if (item === 'Other' && otherDietaryText.trim()) {
      return `Other (${otherDietaryText.trim()})`
    }
    return item
  })
  return parts.join(', ')
}

export function buildInquiryEmailSubject(name: string, itemTypes: ItemTypeOption[]): string {
  const cleanName = name.trim() || 'Website Visitor'
  const itemsLabel = itemTypes.length > 0 ? itemTypes.join(', ') : 'Custom Bake'
  return `New Custom Bake Request from ${cleanName} — ${itemsLabel}`
}

function sanitizeHeaderValue(value: string): string {
  // HTTP fetch headers must contain only ISO-8859-1 characters without CR/LF
  return value.replace(/[\r\n]+/g, ' ').replace(/[^\x20-\x7E]/g, '').trim()
}

export function buildNtfyTitle(name: string): string {
  const cleanName = sanitizeHeaderValue(name) || 'Website Visitor'
  return `New Custom Bake Inquiry: ${cleanName}`
}

export function buildNtfyBody(input: BakeInquiryPayloadInput): string {
  const contactParts = [
    `Prefers ${input.preferredContact}`,
    input.phone.trim() ? input.phone.trim() : null,
    input.email.trim() ? input.email.trim() : null,
  ].filter(Boolean)

  const itemsLabel = input.itemTypes.length > 0 ? input.itemTypes.join(', ') : 'Custom Request'
  const dietaryLabel = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const pickupLabel = formatShortDate(input.pickupDate)

  const lines = [
    `Customer: ${input.name.trim()}`,
    `Contact: ${contactParts.join(' | ')}`,
    `Items: ${itemsLabel}`,
    `Dietary: ${dietaryLabel}`,
    `Pickup: ${pickupLabel}${input.servings.trim() ? ` (${input.servings.trim()})` : ''}`,
  ]

  if (input.notes.trim()) {
    lines.push(`Notes: ${input.notes.trim()}`)
  }

  return lines.join('\n')
}

export function buildWeb3FormsPayload(
  input: BakeInquiryPayloadInput,
  config: DeliveryConfig,
): Record<string, string | boolean> {
  const dietarySummary = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const itemSummary = input.itemTypes.join(', ')
  const pickupDisplay = formatShortDate(input.pickupDate)

  const formattedMessage = [
    `Customer: ${input.name.trim()}`,
    `Preferred Contact: ${input.preferredContact}`,
    input.phone.trim() ? `Phone: ${input.phone.trim()}` : null,
    input.email.trim() ? `Email: ${input.email.trim()}` : null,
    `Requested Bakes: ${itemSummary}`,
    `Dietary / Allergy Needs: ${dietarySummary}`,
    `Desired Pickup Date: ${pickupDisplay}`,
    `Approx. Servings / Quantity: ${input.servings.trim()}`,
    input.notes.trim() ? `Flavor & Design Notes:\n${input.notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const payload: Record<string, string | boolean> = {
    access_key: config.web3FormsKey,
    subject: buildInquiryEmailSubject(input.name, input.itemTypes),
    from_name: 'Proof Home Bakery Website',
    name: input.name.trim(),
    email: input.email.trim() || 'no-email-provided@proofhomebakery.local',
    phone: input.phone.trim() || 'Not provided',
    preferred_contact: input.preferredContact,
    item_types: itemSummary,
    dietary_needs: dietarySummary,
    pickup_date: pickupDisplay,
    servings_quantity: input.servings.trim(),
    flavor_design_notes: input.notes.trim() || 'None provided',
    message: formattedMessage,
    botcheck: input.botcheck,
  }

  if (input.email.trim()) {
    payload.replyto = input.email.trim()
  }

  return payload
}

async function sendNtfyNotification(
  input: BakeInquiryPayloadInput,
  config: DeliveryConfig,
): Promise<boolean> {
  const response = await fetch(`${NTFY_BASE_URL}/${encodeURIComponent(config.ntfyTopic)}`, {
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
  config: DeliveryConfig,
): Promise<boolean> {
  if (!config.hasLiveWeb3FormsKey) {
    // Prototype testing: skip placeholder Web3Forms key without blocking ntfy.sh delivery
    return false
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(buildWeb3FormsPayload(input, config)),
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

export async function submitBakeInquiry(
  input: BakeInquiryPayloadInput,
  config: DeliveryConfig,
): Promise<InquiryDeliveryResult> {
  const [ntfyOutcome, emailOutcome] = await Promise.allSettled([
    sendNtfyNotification(input, config),
    sendWeb3FormsEmail(input, config),
  ])

  const ntfySent = ntfyOutcome.status === 'fulfilled' && ntfyOutcome.value === true
  const emailSent = emailOutcome.status === 'fulfilled' && emailOutcome.value === true

  return {
    succeeded: ntfySent || emailSent,
    ntfySent,
    emailSent,
  }
}

export function buildDirectSmsHref(
  input: Pick<
    BakeInquiryPayloadInput,
    'name' | 'itemTypes' | 'dietaryNeeds' | 'otherDietaryText' | 'pickupDate' | 'servings'
  >,
  bakeryPhone: string,
): string {
  const sanitizedPhone = bakeryPhone.replace(/[^\d+]/g, '') || PLACEHOLDER_BAKERY_PHONE
  const itemsLabel = input.itemTypes.length > 0 ? input.itemTypes.join(', ') : 'Custom bake request'
  const dietaryLabel = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const pickupLabel = formatShortDate(input.pickupDate)

  const lines = [
    "Hi Hannah! I'd like to request a custom bake from Proof Home Bakery.",
    `Items: ${itemsLabel}`,
    `Dietary: ${dietaryLabel}`,
    `Pickup Date: ${pickupLabel}`,
  ]

  if (input.servings.trim()) {
    lines.push(`Qty/Servings: ${input.servings.trim()}`)
  }

  if (input.name.trim()) {
    lines.push(`From: ${input.name.trim()}`)
  }

  const body = encodeURIComponent(lines.join('\n'))
  return `sms:${sanitizedPhone}?&body=${body}`
}
