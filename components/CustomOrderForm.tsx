'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Instagram,
  Loader2,
  MessageCircle,
  MessageSquareText,
  PauseCircle,
  RotateCcw,
  Send,
} from 'lucide-react'
import { AllergenNotice } from './AllergenNotice'
import { BAKERY_STATIC_INFO } from '@/sanity/lib/fallbackData'
import type { OrderFormConfigData, SiteSettingsData } from '@/sanity/lib/types'
import {
  buildDirectSmsHref,
  formatReadableDate,
  getBakeryPhone,
  submitBakeInquiry,
  type ContactMethod,
} from '@/lib/inquiryDelivery'

export interface OrderPreselection {
  category?: string
  dietary?: string
  featuredItem?: string
  nonce: number
}

interface CustomOrderFormProps {
  config: OrderFormConfigData
  siteSettings: SiteSettingsData
  preselection: OrderPreselection | null
}

interface FormValues {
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
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  selectedCategory?: string
  pickupDate?: string
  servings?: string
}

const QUANTITY_PRESETS = ['1 Loaf', '1 Dozen', 'Cake (10–16)', 'Large Event (20+)'] as const
const CONTACT_METHODS: ContactMethod[] = ['Text', 'Email', 'Facebook Message']

function getLocalISODate(daysAhead = 1): string {
  const date = new Date()
  date.setDate(date.getDate() + daysAhead)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function isSaturdayDate(isoDate: string): boolean {
  if (!isoDate) return false
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return false
  return new Date(y, m - 1, d).getDay() === 6
}

export function CustomOrderForm({
  config,
  siteSettings,
  preselection,
}: CustomOrderFormProps) {
  const categoryOptions = useMemo(
    () =>
      config.categoryOptions.length > 0
        ? config.categoryOptions
        : ['Artisan Breads & Challah', 'Custom Celebration Cakes', 'Other / Custom Request'],
    [config.categoryOptions],
  )

  const dietaryOptions = useMemo(
    () =>
      config.dietaryCheckboxOptions.length > 0
        ? config.dietaryCheckboxOptions
        : ['Gluten-Free', 'Dairy-Free', 'Vegan', 'Keto', 'Nut-Free'],
    [config.dietaryCheckboxOptions],
  )

  const minLeadDays = Math.max(1, config.minLeadDays || 3)
  const minPickupDate = useMemo(() => getLocalISODate(minLeadDays), [minLeadDays])

  const blockedDateMap = useMemo(() => {
    const map = new Map<string, string | undefined>()
    for (const entry of config.blockedDates || []) {
      if (entry.date) map.set(entry.date, entry.reason)
    }
    return map
  }, [config.blockedDates])

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    preferredContact: 'Text',
    selectedCategory: categoryOptions[0] ?? '',
    dietaryNeeds: [],
    otherDietaryText: '',
    pickupDate: '',
    servings: '',
    notes: '',
    botcheck: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)
  const [preselectBanner, setPreselectBanner] = useState<string | null>(null)
  const [isPulsing, setIsPulsing] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null)

  const formCardRef = useRef<HTMLDivElement>(null)
  const formLoadedAtRef = useRef<number>(Date.now())
  const bakeryPhone = useMemo(() => getBakeryPhone(), [])

  const directSmsHref = useMemo(
    () => buildDirectSmsHref(submittedData ?? values, bakeryPhone),
    [submittedData, values, bakeryPhone],
  )

  useEffect(() => {
    formLoadedAtRef.current = Date.now()
  }, [])

  // Handle pre-selection from Menu Categories, Featured Items, or Seasonal Spotlight
  useEffect(() => {
    if (!preselection) return

    setSubmittedData(null)
    setSubmitError(null)
    setErrors({})

    const parts: string[] = []

    setValues((prev) => {
      let nextCategory = prev.selectedCategory
      if (preselection.category) {
        const exact = categoryOptions.find(
          (opt) => opt.toLowerCase() === preselection.category!.toLowerCase(),
        )
        const fuzzy =
          exact ||
          categoryOptions.find((opt) =>
            opt.toLowerCase().includes(preselection.category!.toLowerCase().split(' ')[0]),
          )
        nextCategory = fuzzy || preselection.category
        parts.push(nextCategory)
      }

      let nextDietary = prev.dietaryNeeds
      if (preselection.dietary) {
        const exactDietary = dietaryOptions.find(
          (opt) => opt.toLowerCase() === preselection.dietary!.toLowerCase(),
        )
        const target = exactDietary || preselection.dietary
        nextDietary = Array.from(new Set([...prev.dietaryNeeds, target]))
        parts.push(target)
      }

      let nextNotes = prev.notes
      if (preselection.featuredItem) {
        const line = `Interested in: ${preselection.featuredItem}`
        if (!prev.notes.includes(preselection.featuredItem)) {
          nextNotes = prev.notes.trim() ? `${line}\n${prev.notes}` : `${line} — `
        }
        parts.push(preselection.featuredItem)
      }

      return {
        ...prev,
        selectedCategory: nextCategory,
        dietaryNeeds: nextDietary,
        notes: nextNotes,
      }
    })

    if (parts.length > 0) {
      setPreselectBanner(`Pre-selected: ${parts.join(' · ')}`)
    }

    setIsPulsing(true)
    const timer = window.setTimeout(() => setIsPulsing(false), 1150)
    return () => window.clearTimeout(timer)
  }, [preselection, categoryOptions, dietaryOptions])

  const saturdayWarning = isSaturdayDate(values.pickupDate)
  const blockedDateReason = values.pickupDate ? blockedDateMap.get(values.pickupDate) : undefined
  const isBlockedDate = Boolean(values.pickupDate && blockedDateMap.has(values.pickupDate))
  const isTooSoonDate = Boolean(values.pickupDate && values.pickupDate < minPickupDate)

  const toggleDietary = (option: string) => {
    setValues((prev) => {
      const exists = prev.dietaryNeeds.includes(option)
      const next = exists
        ? prev.dietaryNeeds.filter((d) => d !== option)
        : [...prev.dietaryNeeds, option]
      return { ...prev, dietaryNeeds: next }
    })
    setSubmitError(null)
  }

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}

    if (!values.name.trim()) {
      nextErrors.name = 'Please share your name so Hannah knows who to reply to.'
    }

    const emailTrimmed = values.email.trim()
    const phoneTrimmed = values.phone.trim()

    if (values.preferredContact === 'Email' && !emailTrimmed) {
      nextErrors.email = 'Please enter your email address for Email replies.'
    } else if (emailTrimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (values.preferredContact === 'Text' && !phoneTrimmed) {
      nextErrors.phone = 'Please enter your mobile number so Hannah can text you.'
    } else if (phoneTrimmed && phoneTrimmed.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }

    if (!emailTrimmed && !phoneTrimmed) {
      nextErrors.email = 'Please provide at least an email or phone number.'
      nextErrors.phone = 'Please provide at least an email or phone number.'
    }

    if (!values.selectedCategory.trim()) {
      nextErrors.selectedCategory = 'Please select a category from the dropdown.'
    }

    if (!values.pickupDate) {
      nextErrors.pickupDate = 'Please select your desired local pickup date.'
    } else if (isSaturdayDate(values.pickupDate)) {
      nextErrors.pickupDate =
        'Proof Home Bakery is closed on Saturdays. Please choose Friday (10 AM–4 PM) or Sunday–Thursday.'
    } else if (blockedDateMap.has(values.pickupDate)) {
      const reason = blockedDateMap.get(values.pickupDate)
      nextErrors.pickupDate = reason
        ? `Sorry, that date is unavailable (${reason}). Please choose another pickup date.`
        : 'Sorry, that pickup date is already booked. Please choose another date.'
    } else if (values.pickupDate < minPickupDate) {
      nextErrors.pickupDate = `Please choose a date at least ${minLeadDays} ${
        minLeadDays === 1 ? 'day' : 'days'
      } ahead so Hannah can bake fresh to order.`
    }

    if (!values.servings.trim()) {
      nextErrors.servings = 'Please pick a preset or enter an approximate quantity/servings.'
    }

    return nextErrors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!config.acceptingOrders || isSubmitting) return

    const validationErrors = validate()
    setErrors(validationErrors)
    setSubmitError(null)

    if (Object.keys(validationErrors).length > 0) {
      formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    if (values.botcheck) {
      setSubmittedData(values)
      setPreselectBanner(null)
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitBakeInquiry({
        ...values,
        formLoadedAt: formLoadedAtRef.current,
      })
      if (!result.succeeded) {
        throw new Error('Both ntfy.sh and Web3Forms delivery failed.')
      }

      setSubmittedData(values)
      setPreselectBanner(null)
      formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch {
      setSubmitError(
        'We couldn’t send your request right now — your details are still safely filled in below. Tap "Open in SMS" to text your exact request straight to Hannah, or try submitting again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setSubmittedData(null)
    setSubmitError(null)
    setErrors({})
    setPreselectBanner(null)
    formLoadedAtRef.current = Date.now()
    setValues({
      name: '',
      email: '',
      phone: '',
      preferredContact: 'Text',
      selectedCategory: categoryOptions[0] ?? '',
      dietaryNeeds: [],
      otherDietaryText: '',
      pickupDate: '',
      servings: '',
      notes: '',
      botcheck: false,
    })
  }

  const dropdownOptions = categoryOptions.includes(values.selectedCategory)
    ? categoryOptions
    : values.selectedCategory
      ? [values.selectedCategory, ...categoryOptions]
      : categoryOptions

  const faqItems = useMemo(
    () => [
      {
        q: 'How far in advance should I order?',
        a: `Please allow at least ${minLeadDays} days notice for breads, scones, muffins, and donuts, and 1–2 weeks for custom celebration cakes or holiday specials.`,
      },
      {
        q: 'How do custom quotes & deposits work?',
        a: config.depositPolicyText,
      },
      {
        q: 'Where and when is local pickup?',
        a: `${siteSettings.pickupLocationLabel}. Once your order is confirmed, Hannah texts you the exact Mendota Heights address and easy doorstep pickup details. Hours: ${siteSettings.businessHours
          .map((h) => `${h.day}: ${h.hours}`)
          .join(' • ')}. No walk-ins or shipping.`,
      },
      {
        q: 'How are gluten-free & allergy requests handled?',
        a: `${siteSettings.allergenDisclaimerBody} Every allergy-friendly order is discussed with you personally before baking so you can review exact ingredients and decide what is right for your table.`,
      },
    ],
    [minLeadDays, config.depositPolicyText, siteSettings],
  )

  const errorCount = Object.keys(errors).length

  return (
    <section id="inquire" className="bg-[#F7FAF9] py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        {/* Centered Calm Heading + Quiet 3-Step Flow */}
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
            Custom Order Inquiry
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
            Request a Custom Bake
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#476062] sm:text-base">
            No payment today—send your request, receive a custom quote from Hannah, and pick up
            fresh in Mendota Heights.
          </p>
        </div>

        {/* Clean Left-Accented Allergen + MN Cottage Food Notice */}
        <div className="mt-8">
          <AllergenNotice
            title={siteSettings.allergenDisclaimerTitle}
            body={siteSettings.allergenDisclaimerBody}
            cottageFoodNotice={siteSettings.cottageFoodNotice}
            variant="form"
          />
        </div>

        {/* Single-Column Flat Form Surface (No Nested Card-Inside-Card Chrome) */}
        <div
          ref={formCardRef}
          className={`mt-6 scroll-mt-24 rounded-2xl border border-[#DCEAE8] bg-white p-6 sm:p-9 ${
            isPulsing ? 'animate-form-highlight' : ''
          }`}
        >
          {!config.acceptingOrders ? (
            <div role="status" aria-live="polite" className="py-6 text-center">
              <PauseCircle className="mx-auto h-10 w-10 text-[#174447]" />
              <h3 className="mt-3 font-serif text-3xl font-semibold text-[#162C2E]">
                Temporarily Not Accepting New Requests
              </h3>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#476062]">
                {config.pausedNoticeText}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-bold text-[#174447]">
                <a
                  href={BAKERY_STATIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-[#65DFDF] decoration-2 underline-offset-4"
                >
                  <MessageCircle className="h-4 w-4" />
                  Follow on Facebook
                </a>
                <a
                  href={BAKERY_STATIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-[#65DFDF] decoration-2 underline-offset-4"
                >
                  <Instagram className="h-4 w-4" />
                  @ProofHomeBakery
                </a>
              </div>
            </div>
          ) : submittedData ? (
            <div role="status" aria-live="polite" className="py-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-7 w-7 shrink-0 text-[#174447]" />
                <div>
                  <p className="text-[11px] font-bold tracking-[0.18em] text-[#174447] uppercase">
                    Request Sent
                  </p>
                  <h3 className="font-serif text-3xl font-semibold text-[#162C2E]">
                    Thank you, {submittedData.name}!
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#476062] sm:text-base">
                Thank you! Your request has been sent to Hannah. She reviews every custom bake
                personally and typically replies within 24 hours (Sun–Fri) with a custom quote. Once
                your order is confirmed, she&rsquo;ll text you the exact Mendota Heights address and
                easy doorstep pickup instructions.
              </p>

              <dl className="mt-6 grid gap-4 border-y border-[#E3EFEE] py-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#60797B]">Category Requested</dt>
                  <dd className="mt-0.5 font-semibold text-[#162C2E]">
                    {submittedData.selectedCategory}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#60797B]">Desired Pickup Date</dt>
                  <dd className="mt-0.5 font-semibold text-[#162C2E]">
                    {formatReadableDate(submittedData.pickupDate)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#60797B]">Dietary &amp; Allergy Needs</dt>
                  <dd className="mt-0.5 font-semibold text-[#162C2E]">
                    {submittedData.dietaryNeeds.length > 0
                      ? submittedData.dietaryNeeds.join(', ')
                      : 'Standard / No Restrictions'}
                    {submittedData.otherDietaryText ? ` (${submittedData.otherDietaryText})` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#60797B]">Servings / Quantity</dt>
                  <dd className="mt-0.5 font-semibold text-[#162C2E]">{submittedData.servings}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#60797B]">Preferred Reply</dt>
                  <dd className="mt-0.5 font-semibold text-[#162C2E]">
                    {submittedData.preferredContact}
                    {submittedData.phone ? ` · ${submittedData.phone}` : ''}
                    {submittedData.email ? ` · ${submittedData.email}` : ''}
                  </dd>
                </div>
                {submittedData.notes && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#60797B]">Flavor &amp; Design Notes</dt>
                    <dd className="mt-0.5 whitespace-pre-line text-[#476062]">
                      {submittedData.notes}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#174447] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0F3134]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Submit Another Request
                </button>
                <a
                  href={directSmsHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-4"
                >
                  <MessageSquareText className="h-4 w-4" />
                  Prefer to text directly? Open in SMS
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              <input
                type="checkbox"
                name="botcheck"
                checked={values.botcheck}
                onChange={(e) => setValues((prev) => ({ ...prev, botcheck: e.target.checked }))}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                style={{ display: 'none' }}
              />

              {preselectBanner && (
                <div className="flex items-center justify-between gap-3 border-l-2 border-[#65DFDF] bg-[#F2F8F7] px-4 py-2.5 text-xs font-semibold text-[#174447]">
                  <span>{preselectBanner}</span>
                  <button
                    type="button"
                    onClick={() => setPreselectBanner(null)}
                    className="text-[#60797B] underline hover:text-[#162C2E]"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {errorCount > 0 && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border-l-2 border-[#9E2A47] bg-[#FDF2F5] px-4 py-3 text-xs font-semibold text-[#7D1E37]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9E2A47]" />
                  <span>
                    Please review {errorCount} highlighted{' '}
                    {errorCount === 1 ? 'field' : 'fields'} below before sending.
                  </span>
                </div>
              )}

              {/* STEP 01: What You're Craving */}
              <fieldset className="space-y-5">
                <legend className="text-[11px] font-bold tracking-[0.2em] text-[#174447] uppercase">
                  01 · What You&rsquo;re Craving
                </legend>

                <div>
                  <label
                    htmlFor="order-category"
                    className="block text-sm font-semibold text-[#162C2E]"
                  >
                    Bake Category <span className="text-[#9E2A47]">*</span>
                  </label>
                  <select
                    id="order-category"
                    value={values.selectedCategory}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, selectedCategory: e.target.value }))
                      setErrors((prev) => ({ ...prev, selectedCategory: undefined }))
                      setSubmitError(null)
                    }}
                    aria-invalid={Boolean(errors.selectedCategory)}
                    className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm font-medium text-[#162C2E] focus:bg-white ${
                      errors.selectedCategory ? 'border-[#9E2A47]' : 'border-[#D5E7E5]'
                    }`}
                  >
                    {dropdownOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.selectedCategory && (
                    <p className="mt-1 text-xs font-semibold text-[#9E2A47]">
                      {errors.selectedCategory}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#162C2E]">
                      Dietary &amp; Allergy Options{' '}
                      <span className="font-normal text-[#60797B]">(Optional)</span>
                    </span>
                    {values.dietaryNeeds.length > 0 && (
                      <span className="text-xs font-semibold text-[#174447]">
                        {values.dietaryNeeds.length} selected
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {dietaryOptions.map((option) => {
                      const checked = values.dietaryNeeds.includes(option)
                      return (
                        <label
                          key={option}
                          className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            checked
                              ? 'border-[#174447] bg-[#174447] text-white'
                              : 'border-[#D5E7E5] bg-white text-[#354E50] hover:border-[#174447]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDietary(option)}
                            className="sr-only"
                          />
                          {checked && <Check className="h-3.5 w-3.5 text-[#65DFDF]" />}
                          <span>{option}</span>
                        </label>
                      )
                    })}
                  </div>

                  <input
                    id="order-other-dietary"
                    type="text"
                    aria-label="Specific single-ingredient eliminations (optional)"
                    placeholder="Specific allergy or ingredient elimination (optional, e.g., sesame-free)"
                    value={values.otherDietaryText}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, otherDietaryText: e.target.value }))
                    }
                    className="mt-3 min-h-[42px] w-full rounded-xl border border-[#D5E7E5] bg-[#F9FCFB] px-3.5 py-2 text-sm text-[#162C2E] placeholder:text-[#789193] focus:bg-white"
                  />
                </div>
              </fieldset>

              <hr className="border-[#E8F2F1]" />

              {/* STEP 02: Pickup Date, Quantity & Notes */}
              <fieldset className="space-y-5">
                <legend className="text-[11px] font-bold tracking-[0.2em] text-[#174447] uppercase">
                  02 · Date &amp; Quantity
                </legend>

                <p className="text-xs text-[#60797B]">
                  Requires {minLeadDays}+ days notice · Closed Saturdays · Friday pickup until 4 PM
                </p>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-date"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Desired Pickup Date <span className="text-[#9E2A47]">*</span>
                    </label>
                    <input
                      id="order-date"
                      type="date"
                      min={minPickupDate}
                      value={values.pickupDate}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, pickupDate: e.target.value }))
                        setErrors((prev) => ({ ...prev, pickupDate: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={
                        Boolean(errors.pickupDate) ||
                        saturdayWarning ||
                        isBlockedDate ||
                        isTooSoonDate
                      }
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm text-[#162C2E] focus:bg-white ${
                        errors.pickupDate || saturdayWarning || isBlockedDate || isTooSoonDate
                          ? 'border-[#9E2A47]'
                          : 'border-[#D5E7E5]'
                      }`}
                    />
                    {saturdayWarning && !errors.pickupDate && (
                      <p className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-[#9E2A47]">
                        <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>
                          Heads up: Proof Home Bakery is closed on Saturdays. Friday pickup runs 10
                          AM–4 PM!
                        </span>
                      </p>
                    )}
                    {isBlockedDate && !saturdayWarning && !errors.pickupDate && (
                      <p className="mt-1.5 text-xs font-semibold text-[#9E2A47]">
                        That date is unavailable
                        {blockedDateReason ? ` (${blockedDateReason})` : ''}. Please pick another
                        date.
                      </p>
                    )}
                    {isTooSoonDate && !saturdayWarning && !isBlockedDate && !errors.pickupDate && (
                      <p className="mt-1.5 text-xs font-semibold text-[#9E2A47]">
                        Please choose a date at least {minLeadDays} days ahead.
                      </p>
                    )}
                    {errors.pickupDate && (
                      <p className="mt-1 text-xs font-semibold text-[#9E2A47]">
                        {errors.pickupDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-servings"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Approx. Quantity <span className="text-[#9E2A47]">*</span>
                    </label>
                    <input
                      id="order-servings"
                      type="text"
                      placeholder="e.g., 2 loaves, 1 dozen, 12 guests"
                      value={values.servings}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, servings: e.target.value }))
                        setErrors((prev) => ({ ...prev, servings: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={Boolean(errors.servings)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#789193] focus:bg-white ${
                        errors.servings ? 'border-[#9E2A47]' : 'border-[#D5E7E5]'
                      }`}
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {QUANTITY_PRESETS.map((preset) => {
                        const active = values.servings === preset
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setValues((prev) => ({ ...prev, servings: preset }))
                              setErrors((prev) => ({ ...prev, servings: undefined }))
                              setSubmitError(null)
                            }}
                            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              active
                                ? 'border-[#174447] bg-[#174447] text-white'
                                : 'border-[#DCEAE8] bg-white text-[#476062] hover:border-[#174447]'
                            }`}
                          >
                            {preset}
                          </button>
                        )
                      })}
                    </div>
                    {errors.servings && (
                      <p className="mt-1 text-xs font-semibold text-[#9E2A47]">{errors.servings}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-sm font-semibold text-[#162C2E]"
                  >
                    Flavor &amp; Design Notes{' '}
                    <span className="font-normal text-[#60797B]">(Optional)</span>
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    placeholder={config.customNotePlaceholder}
                    value={values.notes}
                    onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-[#D5E7E5] bg-[#F9FCFB] px-3.5 py-3 text-sm leading-relaxed text-[#162C2E] placeholder:text-[#789193] focus:bg-white"
                  />
                </div>
              </fieldset>

              <hr className="border-[#E8F2F1]" />

              {/* STEP 03: Contact Info */}
              <fieldset className="space-y-5">
                <legend className="text-[11px] font-bold tracking-[0.2em] text-[#174447] uppercase">
                  03 · How Should Hannah Reply?
                </legend>

                <div
                  className="inline-flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="Preferred contact method"
                >
                  {CONTACT_METHODS.map((method) => {
                    const selected = values.preferredContact === method
                    return (
                      <label
                        key={method}
                        className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                          selected
                            ? 'border-[#174447] bg-[#174447] text-white'
                            : 'border-[#D5E7E5] bg-white text-[#354E50] hover:border-[#174447]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContact"
                          value={method}
                          checked={selected}
                          onChange={() =>
                            setValues((prev) => ({ ...prev, preferredContact: method }))
                          }
                          className="sr-only"
                        />
                        <span>{method}</span>
                      </label>
                    )
                  })}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="order-name"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Full Name <span className="text-[#9E2A47]">*</span>
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g., Sarah Cohen"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }))
                        setErrors((prev) => ({ ...prev, name: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#789193] focus:bg-white ${
                        errors.name ? 'border-[#9E2A47]' : 'border-[#D5E7E5]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-semibold text-[#9E2A47]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Phone Number{' '}
                      {values.preferredContact === 'Text' ? (
                        <span className="text-[#9E2A47]">*</span>
                      ) : (
                        <span className="font-normal text-[#60797B]">(Optional)</span>
                      )}
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(651) 555-0148"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, phone: e.target.value }))
                        setErrors((prev) => ({ ...prev, phone: undefined, email: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#789193] focus:bg-white ${
                        errors.phone ? 'border-[#9E2A47]' : 'border-[#D5E7E5]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-semibold text-[#9E2A47]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="order-email"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Email Address{' '}
                      {values.preferredContact === 'Email' ? (
                        <span className="text-[#9E2A47]">*</span>
                      ) : (
                        <span className="font-normal text-[#60797B]">(Optional)</span>
                      )}
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }))
                        setErrors((prev) => ({ ...prev, email: undefined, phone: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F9FCFB] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#789193] focus:bg-white ${
                        errors.email ? 'border-[#9E2A47]' : 'border-[#D5E7E5]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-semibold text-[#9E2A47]">{errors.email}</p>
                    )}
                  </div>
                </div>
              </fieldset>

              {submitError && (
                <div
                  role="alert"
                  className="border-l-2 border-[#9E2A47] bg-[#FDF2F5] p-4 text-xs leading-relaxed text-[#7D1E37]"
                >
                  <p className="font-medium">{submitError}</p>
                  <div className="mt-3 flex flex-wrap gap-4 font-bold">
                    <a href={directSmsHref} className="text-[#174447] underline">
                      Open in SMS (Pre-Filled)
                    </a>
                    <a
                      href={BAKERY_STATIC_INFO.facebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      Message on Facebook
                    </a>
                  </div>
                </div>
              )}

              {/* Clean Submit Row + Understated SMS Link + 24-Hour Zero-Commitment Promise */}
              <div className="space-y-3 border-t border-[#E8F2F1] pt-6">
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#174447] px-8 text-sm font-semibold text-white transition-colors hover:bg-[#0F3134] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#65DFDF]" />
                        <span>Sending request...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#65DFDF]" />
                        <span>Send Bake Request</span>
                      </>
                    )}
                  </button>

                  <a
                    href={directSmsHref}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-4 hover:text-[#0F3134]"
                  >
                    <MessageSquareText className="h-3.5 w-3.5 shrink-0" />
                    <span>Prefer to text directly? Open in SMS</span>
                  </a>
                </div>

                <p className="text-center text-xs text-[#60797B] sm:text-left">
                  Hannah personally replies within 24 hours (Sun–Fri). No payment or commitment
                  until you approve your quote.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Quiet Borderless FAQ Accordion Centered Below the Form */}
        <div id="policies" className="mt-14 scroll-mt-24">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#174447] uppercase">
            Questions &amp; Policies
          </p>
          <div className="mt-3 divide-y divide-[#DCEAE8] border-y border-[#DCEAE8]">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3.5 text-left text-sm font-semibold text-[#162C2E] transition-colors hover:text-[#174447]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#476062] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-sm leading-relaxed text-[#476062]">{item.a}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
