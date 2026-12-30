'use client'

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquareText,
  PauseCircle,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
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
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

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

  // Handle pre-selection from Menu Categories, Featured Items, Dietary Strip, or Seasonal Spotlight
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
      setPreselectBanner(`Pre-selected: ${parts.join(' • ')} — adjust any details below.`)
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

  const contactMethods: { value: ContactMethod; icon: typeof Phone; hint: string }[] = [
    { value: 'Text', icon: Phone, hint: 'Fastest' },
    { value: 'Email', icon: Mail, hint: 'Detailed quote' },
    { value: 'Facebook Message', icon: MessageCircle, hint: 'Messenger DM' },
  ]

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
        a: `${siteSettings.pickupLocationLabel}. Hours: ${siteSettings.businessHours
          .map((h) => `${h.day}: ${h.hours}`)
          .join(' • ')}. No walk-ins or shipping.`,
      },
      {
        q: 'Are bakes safe for celiac or severe allergies?',
        a: `${siteSettings.allergenDisclaimerBody}`,
      },
    ],
    [minLeadDays, config.depositPolicyText, siteSettings],
  )

  const errorCount = Object.keys(errors).length

  return (
    <section id="inquire" className="border-t border-[#D5E7E5] bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BBD6D4] bg-[#DFF5F4] px-3.5 py-1.5 text-xs font-bold tracking-[0.15em] text-[#143739] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Custom Bake Inquiry</span>
          </div>

          <h2 className="mt-4 font-serif text-4xl font-semibold text-[#162C2E] sm:text-5xl">
            Request a Custom Bake
          </h2>

          <p className="mt-2.5 text-base leading-relaxed text-[#3E5557]">
            No payment is collected today—share what you&rsquo;re craving and Hannah will reply
            personally with a custom quote and pickup availability.
          </p>
        </div>

        {/* PROMINENT ALLERGEN + MN COTTAGE FOOD NOTICE DIRECTLY ABOVE THE FORM */}
        <div className="mx-auto mt-8 max-w-4xl">
          <AllergenNotice
            title={siteSettings.allergenDisclaimerTitle}
            body={siteSettings.allergenDisclaimerBody}
            cottageFoodNotice={siteSettings.cottageFoodNotice}
            variant="form"
          />
        </div>

        {/* Form + Collapsible FAQ / Quick Contact Split */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* Main Inquiry Form Card */}
          <div
            ref={formCardRef}
            className={`scroll-mt-24 rounded-[2rem] border border-[#CFE3E1] bg-[#F7FAF9] p-4 shadow-[0_20px_50px_-30px_rgba(22,44,46,0.22)] sm:p-7 lg:col-span-8 ${
              isPulsing ? 'animate-form-highlight' : ''
            }`}
          >
            {!config.acceptingOrders ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#BBD6D4] bg-white p-6 text-center sm:p-10"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DFF5F4] text-[#174447]">
                  <PauseCircle className="h-8 w-8" />
                </span>
                <p className="mt-4 text-xs font-bold tracking-[0.18em] text-[#174447] uppercase">
                  Order Calendar Paused
                </p>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#162C2E]">
                  Temporarily Not Accepting New Requests
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#3E5557] sm:text-base">
                  {config.pausedNoticeText}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={BAKERY_STATIC_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#174447] px-6 text-xs font-bold text-white hover:bg-[#0F3134]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#65DFDF]" />
                    Follow on Facebook
                  </a>
                  <a
                    href={BAKERY_STATIC_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#174447] bg-[#F7FAF9] px-6 text-xs font-bold text-[#174447] hover:bg-[#EAF4F3]"
                  >
                    <Instagram className="h-4 w-4" />
                    @ProofHomeBakery
                  </a>
                </div>
              </div>
            ) : submittedData ? (
              <div role="status" aria-live="polite" className="rounded-2xl bg-white p-6 sm:p-7">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DFF5F4] text-[#174447]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#174447] uppercase">
                      Request Sent
                    </p>
                    <h3 className="mt-0.5 font-serif text-3xl font-semibold text-[#162C2E]">
                      Thank you, {submittedData.name}!
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#3E5557]">
                  Thank you! Your request has been sent to Hannah. She reviews every custom bake
                  personally and will reply soon with a quote.
                </p>

                <div className="mt-6 rounded-2xl border border-[#D5E7E5] bg-[#F7FAF9] p-5">
                  <p className="text-xs font-bold tracking-wider text-[#4C6567] uppercase">
                    Your Bake Request Summary
                  </p>
                  <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#4C6567]">Category Requested</dt>
                      <dd className="mt-0.5 font-semibold text-[#162C2E]">
                        {submittedData.selectedCategory}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4C6567]">Desired Pickup Date</dt>
                      <dd className="mt-0.5 font-semibold text-[#162C2E]">
                        {formatReadableDate(submittedData.pickupDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4C6567]">Dietary &amp; Allergy Needs</dt>
                      <dd className="mt-0.5 font-semibold text-[#162C2E]">
                        {submittedData.dietaryNeeds.length > 0
                          ? submittedData.dietaryNeeds.join(', ')
                          : 'Standard / No Restrictions'}
                        {submittedData.otherDietaryText
                          ? ` (${submittedData.otherDietaryText})`
                          : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#4C6567]">Servings / Quantity</dt>
                      <dd className="mt-0.5 font-semibold text-[#162C2E]">
                        {submittedData.servings}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#4C6567]">Preferred Reply Method</dt>
                      <dd className="mt-0.5 font-semibold text-[#162C2E]">
                        {submittedData.preferredContact}
                        {submittedData.phone ? ` • ${submittedData.phone}` : ''}
                        {submittedData.email ? ` • ${submittedData.email}` : ''}
                      </dd>
                    </div>
                    {submittedData.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#4C6567]">Flavor &amp; Design Notes</dt>
                        <dd className="mt-0.5 whitespace-pre-line text-[#3E5557]">
                          {submittedData.notes}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#174447] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0F3134]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Submit Another Request
                  </button>
                  <a
                    href={directSmsHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#174447] bg-[#DFF5F4] px-5 text-sm font-bold text-[#143739] transition-colors hover:bg-[#65DFDF]"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    Prefer to text directly? Open in SMS
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7 rounded-2xl bg-white p-5 sm:p-7"
              >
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
                  <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#BBD6D4] bg-[#DFF5F4]/80 px-4 py-3 text-sm text-[#143739]">
                    <p className="flex items-center gap-2 font-semibold">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#174447]" />
                      <span>{preselectBanner}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreselectBanner(null)}
                      className="text-xs font-bold text-[#174447] underline"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-[#EFC9D3] bg-[#FDF2F5] px-4 py-3.5 text-sm text-[#7D1E37]"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9E2A47]" />
                    <p className="font-semibold">
                      Please review {errorCount} highlighted{' '}
                      {errorCount === 1 ? 'field' : 'fields'} below before sending your request.
                    </p>
                  </div>
                )}

                {/* GROUP 1: Order & Allergy Preferences FIRST (matches user intent immediately!) */}
                <fieldset className="space-y-5">
                  <legend className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#162C2E]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DFF5F4] font-sans text-xs font-bold text-[#174447]">
                      1
                    </span>
                    What Are You Craving?
                  </legend>

                  <div>
                    <label
                      htmlFor="order-category"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      What would you like to order? <span className="text-[#9E2A47]">*</span>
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
                      className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2.5 text-sm font-medium text-[#162C2E] focus:bg-white ${
                        errors.selectedCategory ? 'border-[#9E2A47]' : 'border-[#CFE3E1]'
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

                  {/* Allergy & Dietary Checkboxes */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="block text-sm font-semibold text-[#162C2E]">
                        Dietary &amp; Allergy Options
                      </span>
                      <span className="rounded-full bg-[#DFF5F4] px-2.5 py-0.5 text-xs font-bold text-[#143739]">
                        {values.dietaryNeeds.length === 0
                          ? 'Standard recipe'
                          : `${values.dietaryNeeds.length} selected`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4C6567]">
                      Tap any dietary needs (or leave blank for standard recipes).
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {dietaryOptions.map((option) => {
                        const checked = values.dietaryNeeds.includes(option)
                        return (
                          <label
                            key={option}
                            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                              checked
                                ? 'border-[#174447] bg-[#174447] text-white shadow-xs ring-2 ring-[#65DFDF]/60'
                                : 'border-[#CFE3E1] bg-white text-[#2F4749] hover:border-[#174447]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleDietary(option)}
                              className="sr-only"
                            />
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                checked
                                  ? 'border-[#65DFDF] bg-[#65DFDF] text-[#0E2628]'
                                  : 'border-[#BBD6D4] bg-white'
                              }`}
                            >
                              {checked && <Check className="h-2.5 w-2.5 stroke-[3.25]" />}
                            </span>
                            <span>{option}</span>
                          </label>
                        )
                      })}
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor="order-other-dietary"
                        className="block text-xs font-semibold text-[#3E5557]"
                      >
                        Specific Single-Ingredient Eliminations{' '}
                        <span className="font-normal text-[#4C6567]">(Optional)</span>
                      </label>
                      <input
                        id="order-other-dietary"
                        type="text"
                        placeholder="e.g., Sesame-free, soy-free, no coconut..."
                        value={values.otherDietaryText}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, otherDietaryText: e.target.value }))
                        }
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] px-3.5 py-2 text-sm text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white"
                      />
                    </div>
                  </div>
                </fieldset>

                <hr className="border-[#E2EFEE]" />

                {/* GROUP 2: Pickup Date (with Upfront Lead-Time & Blocked-Dates Guard) + Quick Quantity Chips */}
                <fieldset className="space-y-4">
                  <legend className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#162C2E]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DFF5F4] font-sans text-xs font-bold text-[#174447]">
                      2
                    </span>
                    Pickup Date &amp; Quantity
                  </legend>

                  {/* Upfront Date Guidance Chip */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-[#D5E7E5] bg-[#F2F9F8] px-3.5 py-2 text-xs font-medium text-[#174447]">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <Calendar className="h-3.5 w-3.5" />
                      Requires {minLeadDays}+ days notice
                    </span>
                    <span aria-hidden="true">•</span>
                    <span>Closed Saturdays</span>
                    <span aria-hidden="true">•</span>
                    <span>Friday pickup until 4 PM</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2.5 text-sm text-[#162C2E] focus:bg-white ${
                          errors.pickupDate || saturdayWarning || isBlockedDate || isTooSoonDate
                            ? 'border-[#9E2A47]'
                            : 'border-[#CFE3E1]'
                        }`}
                      />
                      {saturdayWarning && !errors.pickupDate && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-[#9E2A47]">
                          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            Heads up: Proof Home Bakery is closed on Saturdays. Friday pickup runs
                            10 AM–4 PM!
                          </span>
                        </p>
                      )}
                      {isBlockedDate && !saturdayWarning && !errors.pickupDate && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-semibold text-[#9E2A47]">
                          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            That date is unavailable
                            {blockedDateReason ? ` (${blockedDateReason})` : ''}. Please pick
                            another date.
                          </span>
                        </p>
                      )}
                      {isTooSoonDate && !saturdayWarning && !isBlockedDate && !errors.pickupDate && (
                        <p className="mt-1.5 text-xs font-semibold text-[#9E2A47]">
                          Please pick a date at least {minLeadDays} days ahead so Hannah has time
                          to bake fresh.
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
                        Approx. Servings / Quantity <span className="text-[#9E2A47]">*</span>
                      </label>
                      {/* One-Tap Quick Quantity Preset Chips */}
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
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
                              className={`min-h-[32px] rounded-full border px-2.5 text-[11px] font-bold transition-colors ${
                                active
                                  ? 'border-[#174447] bg-[#174447] text-white'
                                  : 'border-[#CFE3E1] bg-[#F7FAF9] text-[#2F4749] hover:border-[#174447]'
                              }`}
                            >
                              {preset}
                            </button>
                          )
                        })}
                      </div>
                      <input
                        id="order-servings"
                        type="text"
                        placeholder="Or type custom count (e.g., 2 loaves + 6 scones)"
                        value={values.servings}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, servings: e.target.value }))
                          setErrors((prev) => ({ ...prev, servings: undefined }))
                          setSubmitError(null)
                        }}
                        aria-invalid={Boolean(errors.servings)}
                        className={`mt-2 min-h-[44px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2 text-sm text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white ${
                          errors.servings ? 'border-[#9E2A47]' : 'border-[#CFE3E1]'
                        }`}
                      />
                      {errors.servings && (
                        <p className="mt-1 text-xs font-semibold text-[#9E2A47]">
                          {errors.servings}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="order-notes"
                      className="block text-sm font-semibold text-[#162C2E]"
                    >
                      Flavor, Design &amp; Custom Notes{' '}
                      <span className="font-normal text-[#4C6567]">(Optional)</span>
                    </label>
                    <textarea
                      id="order-notes"
                      rows={3}
                      placeholder={config.customNotePlaceholder}
                      value={values.notes}
                      onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] px-3.5 py-3 text-sm leading-relaxed text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white"
                    />
                  </div>
                </fieldset>

                <hr className="border-[#E2EFEE]" />

                {/* GROUP 3: Contact Info with Dynamic (Optional) Clarity */}
                <fieldset className="space-y-4">
                  <legend className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#162C2E]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DFF5F4] font-sans text-xs font-bold text-[#174447]">
                      3
                    </span>
                    How Should Hannah Reply?
                  </legend>

                  <div
                    className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                    role="radiogroup"
                    aria-label="Preferred contact method"
                  >
                    {contactMethods.map(({ value, icon: Icon, hint }) => {
                      const selected = values.preferredContact === value
                      return (
                        <label
                          key={value}
                          className={`flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-all ${
                            selected
                              ? 'border-[#174447] bg-[#EAF4F3] ring-1 ring-[#174447]/25'
                              : 'border-[#CFE3E1] bg-white hover:border-[#174447]/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={value}
                            checked={selected}
                            onChange={() =>
                              setValues((prev) => ({ ...prev, preferredContact: value }))
                            }
                            className="sr-only"
                          />
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                              selected
                                ? 'bg-[#174447] text-[#65DFDF]'
                                : 'bg-[#DFF5F4] text-[#174447]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-sm font-semibold text-[#162C2E]">
                              {value}
                            </span>
                            <span className="block text-[11px] text-[#4C6567]">{hint}</span>
                          </span>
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white ${
                          errors.name ? 'border-[#9E2A47]' : 'border-[#CFE3E1]'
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
                          <span className="font-normal text-[#4C6567]">(Optional)</span>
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white ${
                          errors.phone ? 'border-[#9E2A47]' : 'border-[#CFE3E1]'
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
                          <span className="font-normal text-[#4C6567]">(Optional)</span>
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#F7FAF9] px-3.5 py-2.5 text-sm text-[#162C2E] placeholder:text-[#6B8284] focus:bg-white ${
                          errors.email ? 'border-[#9E2A47]' : 'border-[#CFE3E1]'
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
                    className="rounded-2xl border border-[#EFC9D3] bg-[#FDF2F5] p-4 text-sm text-[#7D1E37]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9E2A47]" />
                      <div className="space-y-3">
                        <p className="font-medium leading-relaxed">{submitError}</p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={directSmsHref}
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#174447] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F3134]"
                          >
                            <MessageSquareText className="h-4 w-4 text-[#65DFDF]" />
                            Open in SMS (Pre-Filled)
                          </a>
                          <a
                            href={BAKERY_STATIC_INFO.facebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#EFC9D3] bg-white px-4 py-2 text-xs font-bold text-[#7D1E37]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Message on Facebook
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Bar + Direct SMS Mobile Fallback */}
                <div className="space-y-3.5 border-t border-[#E2EFEE] pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-[#4C6567]">
                      No payment due now—Hannah confirms pricing before booking.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#174447] px-8 py-3 text-base font-bold text-white shadow-[0_12px_26px_-12px_rgba(23,68,71,0.55)] transition-all hover:bg-[#0F3134] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75"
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
                  </div>

                  <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-[#CFE3E1] bg-[#F2F9F8] px-4 py-3 text-center sm:flex-row sm:text-left">
                    <span className="text-xs text-[#3E5557]">
                      On your phone? Pre-fill your selections right in Messages.
                    </span>
                    <a
                      href={directSmsHref}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[#174447] underline decoration-[#65DFDF] decoration-2 underline-offset-4 transition-colors hover:bg-[#DFF5F4] hover:no-underline"
                    >
                      <MessageSquareText className="h-3.5 w-3.5 shrink-0" />
                      <span>Prefer to text directly? Open in SMS</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Companion Sidebar: Compact Collapsible FAQ Accordion + Direct Messaging */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Compact Collapsible FAQ & Order Policies Accordion */}
            <div
              id="policies"
              className="scroll-mt-24 rounded-[1.5rem] border border-[#CFE3E1] bg-[#EAF4F3] p-5 sm:p-6"
            >
              <p className="text-[11px] font-bold tracking-wider text-[#174447] uppercase">
                Order Policies &amp; FAQ
              </p>
              <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#162C2E]">
                Good to Know
              </h3>

              <div className="mt-4 divide-y divide-[#CFE3E1] rounded-2xl border border-[#CFE3E1] bg-white">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaqIndex === idx
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-bold text-[#162C2E] transition-colors hover:text-[#174447]"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#174447] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3.5 text-xs leading-relaxed text-[#3E5557]">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Direct Contact / SMS / Social Card */}
            <div className="rounded-[1.5rem] border border-[#CFE3E1] bg-white p-5 shadow-2xs sm:p-6">
              <p className="text-xs font-bold tracking-wider text-[#174447] uppercase">
                Quick Contact
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#162C2E]">
                Prefer to message directly?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3E5557]">
                Most local neighbors reach Hannah via text, Facebook, or Instagram.
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href={directSmsHref}
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#174447]/30 bg-[#DFF5F4]/80 px-4 py-2.5 text-sm font-bold text-[#143739] transition-colors hover:bg-[#65DFDF]/65"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageSquareText className="h-4 w-4 text-[#174447]" />
                    Text Hannah Directly (SMS)
                  </span>
                  <span className="text-xs">↗</span>
                </a>

                <a
                  href={BAKERY_STATIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] px-4 py-2.5 text-sm font-semibold text-[#162C2E] transition-colors hover:border-[#174447] hover:bg-[#EAF4F3]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-[#174447]" />
                    Facebook Page &amp; Messenger
                  </span>
                  <span className="text-xs text-[#4C6567]">↗</span>
                </a>

                <a
                  href={BAKERY_STATIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#CFE3E1] bg-[#F7FAF9] px-4 py-2.5 text-sm font-semibold text-[#162C2E] transition-colors hover:border-[#174447] hover:bg-[#EAF4F3]"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-[#174447]" />
                    @ProofHomeBakery
                  </span>
                  <span className="text-xs text-[#4C6567]">↗</span>
                </a>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F7FAF9] px-3.5 py-2.5 text-xs text-[#3E5557]">
                <Clock className="h-4 w-4 shrink-0 text-[#174447]" />
                <span>
                  Closed Saturdays •{' '}
                  <a
                    href="#pickup-hours"
                    className="font-bold text-[#174447] underline underline-offset-2"
                  >
                    See pickup hours
                  </a>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
