export const PLACEHOLDER_BAKERY_PHONE = '+16515550199'

export type ContactMethod = 'Text' | 'Email' | 'Facebook Message'

export interface BakeInquiryPayloadInput {
  name: string
  email: string
  phone: string
  preferredContact: ContactMethod
  selectedCategory: string
  dietaryNeeds: string[]
  otherDietaryText: string
  pickupDate: string
  servings: string
  notes: string
  botcheck: boolean
  formLoadedAt?: number
}

export interface InquiryDeliveryResult {
  succeeded: boolean
  ntfySent: boolean
  emailSent: boolean
}

export function getBakeryPhone(): string {
  const rawPhone = process.env.NEXT_PUBLIC_BAKERY_PHONE?.trim()
  return rawPhone ? rawPhone : PLACEHOLDER_BAKERY_PHONE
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

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return 'Flexible / Not specified'
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return isoDate
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDietarySummary(dietaryNeeds: string[], otherDietaryText: string): string {
  const parts = [...dietaryNeeds]
  if (otherDietaryText.trim()) {
    parts.push(`Specific notes: ${otherDietaryText.trim()}`)
  }
  return parts.length > 0 ? parts.join(', ') : 'Standard / No Restrictions'
}

export async function submitBakeInquiry(
  input: BakeInquiryPayloadInput,
): Promise<InquiryDeliveryResult> {
  const response = await fetch('/api/inquire', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(input),
  })

  let result: Partial<InquiryDeliveryResult> | null = null
  try {
    result = (await response.json()) as Partial<InquiryDeliveryResult>
  } catch {
    result = null
  }

  if (!response.ok || !result?.succeeded) {
    return {
      succeeded: false,
      ntfySent: false,
      emailSent: false,
    }
  }

  return {
    succeeded: true,
    ntfySent: Boolean(result.ntfySent),
    emailSent: Boolean(result.emailSent),
  }
}

export function buildDirectSmsHref(
  input: Pick<
    BakeInquiryPayloadInput,
    'name' | 'selectedCategory' | 'dietaryNeeds' | 'otherDietaryText' | 'pickupDate' | 'servings'
  >,
  bakeryPhone: string,
): string {
  const sanitizedPhone = bakeryPhone.replace(/[^\d+]/g, '') || PLACEHOLDER_BAKERY_PHONE
  const categoryLabel = input.selectedCategory.trim() || 'Custom bake request'
  const dietaryLabel = formatDietarySummary(input.dietaryNeeds, input.otherDietaryText)
  const pickupLabel = formatShortDate(input.pickupDate)

  const lines = [
    "Hi Hannah! I'd like to request a custom bake from Proof Home Bakery.",
    `Order: ${categoryLabel}`,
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
