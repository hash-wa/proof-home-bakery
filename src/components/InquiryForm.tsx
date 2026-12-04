import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react'
import {
  BUSINESS_INFO,
  DIETARY_OPTIONS,
  ITEM_TYPE_OPTIONS,
  type ContactMethod,
  type DietaryOption,
  type ItemTypeOption,
} from '../data/bakeryData'
import {
  buildDirectSmsHref,
  getDeliveryConfig,
  submitBakeInquiry,
} from '../utils/inquiryDelivery'

export interface PreselectionPayload {
  item?: ItemTypeOption
  dietary?: DietaryOption
  nonce: number
}

interface InquiryFormProps {
  preselection: PreselectionPayload | null
}

interface FormValues {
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

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  itemTypes?: string
  otherDietaryText?: string
  pickupDate?: string
  servings?: string
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  preferredContact: 'Text',
  itemTypes: [],
  dietaryNeeds: ['Standard / No Restrictions'],
  otherDietaryText: '',
  pickupDate: '',
  servings: '',
  notes: '',
  botcheck: false,
}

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
  const localDate = new Date(y, m - 1, d)
  return localDate.getDay() === 6
}

function formatReadableDate(isoDate: string): string {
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

export function InquiryForm({ preselection }: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)
  const [preselectBanner, setPreselectBanner] = useState<string | null>(null)
  const [isPulsing, setIsPulsing] = useState(false)

  const formCardRef = useRef<HTMLDivElement>(null)
  const otherDietaryInputRef = useRef<HTMLInputElement>(null)
  const minPickupDate = useMemo(() => getLocalISODate(1), [])
  const deliveryConfig = useMemo(() => getDeliveryConfig(), [])

  const directSmsHref = useMemo(
    () => buildDirectSmsHref(submittedData ?? values, deliveryConfig.bakeryPhone),
    [submittedData, values, deliveryConfig.bakeryPhone],
  )

  // Apply preselection whenever user clicks "Inquire About This" or a Dietary Spotlight card
  useEffect(() => {
    if (!preselection) return

    setSubmittedData(null)
    setSubmitError(null)
    setErrors({})

    setValues((prev) => {
      const nextItems = preselection.item
        ? Array.from(new Set([...prev.itemTypes, preselection.item]))
        : prev.itemTypes

      let nextDietary = prev.dietaryNeeds
      if (preselection.dietary) {
        if (preselection.dietary === 'Standard / No Restrictions') {
          nextDietary = ['Standard / No Restrictions']
        } else {
          const withoutStandard = prev.dietaryNeeds.filter(
            (d) => d !== 'Standard / No Restrictions',
          )
          nextDietary = Array.from(new Set([...withoutStandard, preselection.dietary]))
        }
      }

      return {
        ...prev,
        itemTypes: nextItems,
        dietaryNeeds: nextDietary,
      }
    })

    const parts: string[] = []
    if (preselection.item) parts.push(preselection.item)
    if (preselection.dietary) parts.push(preselection.dietary)
    if (parts.length > 0) {
      setPreselectBanner(`Pre-selected: ${parts.join(' + ')} — adjust any details below.`)
    }

    setIsPulsing(true)
    const timer = window.setTimeout(() => setIsPulsing(false), 1150)
    return () => window.clearTimeout(timer)
  }, [preselection])

  const saturdayWarning = isSaturdayDate(values.pickupDate)

  const toggleItemType = (item: ItemTypeOption) => {
    setValues((prev) => {
      const exists = prev.itemTypes.includes(item)
      const itemTypes = exists
        ? prev.itemTypes.filter((i) => i !== item)
        : [...prev.itemTypes, item]
      return { ...prev, itemTypes }
    })
    setErrors((prev) => ({ ...prev, itemTypes: undefined }))
    setSubmitError(null)
  }

  const toggleDietary = (option: DietaryOption) => {
    setValues((prev) => {
      if (option === 'Standard / No Restrictions') {
        const alreadyOnlyStandard =
          prev.dietaryNeeds.length === 1 &&
          prev.dietaryNeeds[0] === 'Standard / No Restrictions'
        return {
          ...prev,
          dietaryNeeds: alreadyOnlyStandard ? [] : ['Standard / No Restrictions'],
        }
      }

      const exists = prev.dietaryNeeds.includes(option)
      const cleaned = prev.dietaryNeeds.filter((d) => d !== 'Standard / No Restrictions')
      const next = exists ? cleaned.filter((d) => d !== option) : [...cleaned, option]

      return {
        ...prev,
        dietaryNeeds: next,
      }
    })

    setSubmitError(null)
    if (option === 'Other') {
      setErrors((prev) => ({ ...prev, otherDietaryText: undefined }))
      window.setTimeout(() => otherDietaryInputRef.current?.focus(), 60)
    }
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

    if (values.itemTypes.length === 0) {
      nextErrors.itemTypes = 'Please select at least one bake category.'
    }

    if (values.dietaryNeeds.includes('Other') && !values.otherDietaryText.trim()) {
      nextErrors.otherDietaryText =
        'Please list the specific ingredients or allergies Hannah should avoid.'
    }

    if (!values.pickupDate) {
      nextErrors.pickupDate = 'Please select your desired local pickup date.'
    } else if (isSaturdayDate(values.pickupDate)) {
      nextErrors.pickupDate =
        'Proof Home Bakery is closed on Saturdays. Please choose Friday (10 AM–4 PM) or Sunday–Thursday.'
    } else if (values.pickupDate < minPickupDate) {
      nextErrors.pickupDate =
        'Because everything is baked fresh to order, please choose a future date.'
    }

    if (!values.servings.trim()) {
      nextErrors.servings = 'Please share an approximate quantity or number of servings.'
    }

    return nextErrors
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const validationErrors = validate()
    setErrors(validationErrors)
    setSubmitError(null)

    if (Object.keys(validationErrors).length > 0) {
      formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    const normalizedValues: FormValues = {
      ...values,
      dietaryNeeds:
        values.dietaryNeeds.length > 0 ? values.dietaryNeeds : ['Standard / No Restrictions'],
    }

    // Silently block automated bot submissions via honeypot
    if (normalizedValues.botcheck) {
      setSubmittedData(normalizedValues)
      setPreselectBanner(null)
      return
    }

    setIsSubmitting(true)

    try {
      const result = await submitBakeInquiry(normalizedValues, deliveryConfig)

      if (!result.succeeded) {
        throw new Error('Both ntfy.sh and Web3Forms delivery failed.')
      }

      setSubmittedData(normalizedValues)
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
    setValues(INITIAL_VALUES)
    setErrors({})
    setPreselectBanner(null)
  }

  const contactMethods: { value: ContactMethod; icon: typeof Phone; hint: string }[] = [
    { value: 'Text', icon: Phone, hint: 'Fastest' },
    { value: 'Email', icon: Mail, hint: 'Detailed quote' },
    { value: 'Facebook Message', icon: MessageCircle, hint: 'Messenger DM' },
  ]

  const errorCount = Object.keys(errors).length

  return (
    <section id="inquire" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E3D5C1] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#B25434] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Custom Bake Inquiry</span>
          </div>

          <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#2B1D15] sm:text-4xl">
            Request a Custom Bake
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[#533E31]">
            Skip the back-and-forth DMs. Share what you&rsquo;re dreaming up, any dietary or
            allergy needs, and your pickup date—Hannah personally reviews every request and replies
            with a custom quote.
          </p>
        </div>

        {/* Form + Logistics Split */}
        <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-12">
          {/* Core Interactive Inquiry Form */}
          <div
            ref={formCardRef}
            className={`scroll-mt-32 rounded-[1.75rem] border border-[#E3D5C1] bg-[#FFFDF9] p-5 shadow-[0_20px_48px_-28px_rgba(43,29,21,0.28)] sm:p-8 lg:col-span-8 ${
              isPulsing ? 'animate-form-highlight' : ''
            }`}
          >
            {submittedData ? (
              /* Clean Confirmation State */
              <div role="status" aria-live="polite" className="py-2">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0EB] text-[#3F5D4F]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#3F5D4F] uppercase">
                      Request Sent
                    </p>
                    <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#2B1D15] sm:text-3xl">
                      Thank you, {submittedData.name}!
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-[#533E31]">
                  Thank you! Your request has been sent to Hannah. She reviews every custom bake
                  personally and will reply soon with a quote.
                </p>

                {/* Inquiry Summary Recipe Card */}
                <div className="mt-6 rounded-2xl border border-[#E3D5C1] bg-[#FAF5EC] p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#6F5A4B] uppercase">
                    Your Bake Request Summary
                  </p>
                  <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#6F5A4B]">Bakes Requested</dt>
                      <dd className="mt-0.5 font-semibold text-[#2B1D15]">
                        {submittedData.itemTypes.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5A4B]">Desired Pickup Date</dt>
                      <dd className="mt-0.5 font-semibold text-[#2B1D15]">
                        {formatReadableDate(submittedData.pickupDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5A4B]">Dietary &amp; Allergy Needs</dt>
                      <dd className="mt-0.5 font-semibold text-[#2B1D15]">
                        {submittedData.dietaryNeeds.join(', ')}
                        {submittedData.dietaryNeeds.includes('Other') &&
                          submittedData.otherDietaryText &&
                          ` (${submittedData.otherDietaryText})`}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5A4B]">Servings / Quantity</dt>
                      <dd className="mt-0.5 font-semibold text-[#2B1D15]">
                        {submittedData.servings}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6F5A4B]">Preferred Reply Method</dt>
                      <dd className="mt-0.5 font-semibold text-[#2B1D15]">
                        {submittedData.preferredContact}
                        {submittedData.phone ? ` • ${submittedData.phone}` : ''}
                        {submittedData.email ? ` • ${submittedData.email}` : ''}
                      </dd>
                    </div>
                    {submittedData.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#6F5A4B]">Flavor &amp; Design Notes</dt>
                        <dd className="mt-0.5 whitespace-pre-line text-[#533E31]">
                          {submittedData.notes}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-5 rounded-xl bg-[#F6E9D2]/65 px-4 py-3 text-xs leading-relaxed text-[#533E31]">
                  <strong className="font-semibold text-[#2B1D15]">What happens next:</strong> No
                  payment is collected now. Once you approve Hannah&rsquo;s custom quote, large or
                  custom orders are confirmed on the calendar with a deposit. Local pickup is at{' '}
                  {BUSINESS_INFO.fullAddress} (closed Saturdays).
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B25434] px-6 py-2.5 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#934227]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Submit Another Request
                  </button>
                  <a
                    href={directSmsHref}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#3F5D4F] bg-[#E8F0EB] px-5 py-2.5 text-sm font-semibold text-[#233A2F] transition-colors hover:bg-[#3F5D4F] hover:text-[#FFFDF9]"
                  >
                    <MessageSquareText className="h-4 w-4" />
                    Prefer to text directly? Open in SMS
                  </a>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E3D5C1] bg-[#FAF5EC] px-5 py-2.5 text-sm font-semibold text-[#2B1D15] transition-colors hover:bg-[#F3EAD9]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B25434]" />
                    Say Hi on Facebook
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Spam-blocking Honeypot Field (Web3Forms botcheck) */}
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

                {/* Preselection Feedback Banner */}
                {preselectBanner && (
                  <div className="flex items-start justify-between gap-3 rounded-2xl border border-[#C68B39]/40 bg-[#F6E9D2]/70 px-4 py-3 text-sm text-[#2B1D15]">
                    <p className="flex items-center gap-2 font-medium">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#B25434]" />
                      <span>{preselectBanner}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreselectBanner(null)}
                      className="text-xs font-semibold text-[#6F5A4B] hover:text-[#2B1D15]"
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {/* Validation Summary */}
                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-[#B25434]/40 bg-[#FDF0EB] px-4 py-3.5 text-sm text-[#7A3018]"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B25434]" />
                    <div>
                      <p className="font-semibold">
                        Please review {errorCount} highlighted{' '}
                        {errorCount === 1 ? 'field' : 'fields'} below before sending your inquiry.
                      </p>
                    </div>
                  </div>
                )}

                {/* GROUP 1: Contact Info */}
                <fieldset className="space-y-4">
                  <legend className="flex items-center gap-2.5 font-serif text-xl font-semibold text-[#2B1D15]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EAD9] font-sans text-xs font-bold text-[#B25434]">
                      1
                    </span>
                    Your Contact Info
                  </legend>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-semibold text-[#2B1D15]"
                      >
                        Full Name <span className="text-[#B25434]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2.5 text-sm text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9] ${
                          errors.name ? 'border-[#B25434]' : 'border-[#DFCBB0]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-semibold text-[#2B1D15]"
                      >
                        Email Address{' '}
                        {values.preferredContact === 'Email' && (
                          <span className="text-[#B25434]">*</span>
                        )}
                      </label>
                      <input
                        id="inquiry-email"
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2.5 text-sm text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9] ${
                          errors.email ? 'border-[#B25434]' : 'border-[#DFCBB0]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-semibold text-[#2B1D15]"
                      >
                        Phone Number{' '}
                        {values.preferredContact === 'Text' && (
                          <span className="text-[#B25434]">*</span>
                        )}
                      </label>
                      <input
                        id="inquiry-phone"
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2.5 text-sm text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9] ${
                          errors.phone ? 'border-[#B25434]' : 'border-[#DFCBB0]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Contact Method */}
                  <div>
                    <span className="block text-sm font-semibold text-[#2B1D15]">
                      Preferred Contact Method
                    </span>
                    <div
                      className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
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
                                ? 'border-[#B25434] bg-[#FBF1E9] text-[#2B1D15] ring-1 ring-[#B25434]/30'
                                : 'border-[#E3D5C1] bg-[#FFFDF9] text-[#533E31] hover:border-[#C68B39]'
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
                                  ? 'bg-[#B25434] text-[#FFFDF9]'
                                  : 'bg-[#F3EAD9] text-[#6F5A4B]'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="min-w-0 leading-tight">
                              <span className="block text-sm font-semibold text-[#2B1D15]">
                                {value}
                              </span>
                              <span className="block text-[11px] text-[#6F5A4B]">{hint}</span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </fieldset>

                <hr className="border-[#EFE3D2]" />

                {/* GROUP 2: Item Type (Checkboxes) */}
                <fieldset className="space-y-3">
                  <legend className="flex items-center gap-2.5 font-serif text-xl font-semibold text-[#2B1D15]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EAD9] font-sans text-xs font-bold text-[#B25434]">
                      2
                    </span>
                    What would you like baked? <span className="text-base text-[#B25434]">*</span>
                  </legend>
                  <p className="text-xs text-[#6F5A4B]">
                    Select one or more categories—mix and match freely.
                  </p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {ITEM_TYPE_OPTIONS.map((item) => {
                      const checked = values.itemTypes.includes(item.value)
                      return (
                        <label
                          key={item.value}
                          className={`flex min-h-[58px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
                            checked
                              ? 'border-[#B25434] bg-[#FBF1E9] shadow-xs ring-2 ring-[#B25434]/20'
                              : 'border-[#E3D5C1] bg-[#FFFDF9] hover:border-[#C68B39]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItemType(item.value)}
                            className="sr-only"
                          />
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              checked
                                ? 'border-[#B25434] bg-[#B25434] text-[#FFFDF9]'
                                : 'border-[#C4B094] bg-[#FFFDF9]'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                          <span className="min-w-0 flex-1 leading-snug">
                            <span className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#2B1D15]">
                                {item.value}
                              </span>
                              {checked && (
                                <span className="rounded-full bg-[#B25434]/12 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#934227] uppercase">
                                  Selected
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#6F5A4B]">
                              {item.hint}
                            </span>
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  {errors.itemTypes && (
                    <p className="text-xs font-medium text-[#B25434]">{errors.itemTypes}</p>
                  )}
                </fieldset>

                <hr className="border-[#EFE3D2]" />

                {/* GROUP 3: Dietary & Allergy Needs (Checkboxes) */}
                <fieldset className="space-y-3">
                  <legend className="flex w-full flex-wrap items-center justify-between gap-2 font-serif text-xl font-semibold text-[#2B1D15]">
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E8F0EB] font-sans text-xs font-bold text-[#3F5D4F]">
                        3
                      </span>
                      Dietary &amp; Allergy Needs
                    </span>
                    {values.dietaryNeeds.length > 0 && (
                      <span className="rounded-full bg-[#E8F0EB] px-2.5 py-0.5 font-sans text-xs font-semibold text-[#2D473B]">
                        {values.dietaryNeeds.includes('Standard / No Restrictions')
                          ? 'Standard recipe'
                          : `${values.dietaryNeeds.length} selected`}
                      </span>
                    )}
                  </legend>
                  <p className="text-xs text-[#6F5A4B]">
                    Tap to select all adaptations needed—highlighted options are active on your
                    request.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {DIETARY_OPTIONS.map((option) => {
                      const checked = values.dietaryNeeds.includes(option)
                      return (
                        <label
                          key={option}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                            checked
                              ? 'border-[#3F5D4F] bg-[#3F5D4F] text-[#FFFDF9] shadow-xs ring-2 ring-[#3F5D4F]/20'
                              : 'border-[#DFCBB0] bg-[#FFFDF9] text-[#4F3B2F] hover:border-[#3F5D4F]/70 hover:bg-[#FAF5EC]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleDietary(option)}
                            className="sr-only"
                          />
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                              checked
                                ? 'border-[#FFFDF9] bg-[#FFFDF9] text-[#3F5D4F]'
                                : 'border-[#C4B299] bg-[#FFFDF9]'
                            }`}
                          >
                            {checked && <Check className="h-2.5 w-2.5 stroke-[3.25]" />}
                          </span>
                          <span>{option}</span>
                        </label>
                      )
                    })}
                  </div>

                  {/* Specific Ingredient Elimination Text Input */}
                  <div className="pt-1">
                    <label
                      htmlFor="inquiry-other-dietary"
                      className="block text-xs font-semibold text-[#533E31]"
                    >
                      Specific Ingredient Eliminations or Allergy Notes{' '}
                      {values.dietaryNeeds.includes('Other') && (
                        <span className="text-[#B25434]">*</span>
                      )}
                    </label>
                    <input
                      ref={otherDietaryInputRef}
                      id="inquiry-other-dietary"
                      type="text"
                      placeholder="e.g., Egg-free, sesame-free, soy-free, celiac-safe prep, no coconut..."
                      value={values.otherDietaryText}
                      onChange={(e) => {
                        const text = e.target.value
                        setValues((prev) => ({
                          ...prev,
                          otherDietaryText: text,
                          dietaryNeeds:
                            text.trim() && !prev.dietaryNeeds.includes('Other')
                              ? [
                                  ...prev.dietaryNeeds.filter(
                                    (d) => d !== 'Standard / No Restrictions',
                                  ),
                                  'Other',
                                ]
                              : prev.dietaryNeeds,
                        }))
                        setErrors((prev) => ({ ...prev, otherDietaryText: undefined }))
                        setSubmitError(null)
                      }}
                      aria-invalid={Boolean(errors.otherDietaryText)}
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2 text-sm text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9] ${
                        errors.otherDietaryText ? 'border-[#B25434]' : 'border-[#DFCBB0]'
                      }`}
                    />
                    {errors.otherDietaryText && (
                      <p className="mt-1 text-xs font-medium text-[#B25434]">
                        {errors.otherDietaryText}
                      </p>
                    )}
                  </div>
                </fieldset>

                <hr className="border-[#EFE3D2]" />

                {/* GROUP 4: Event / Pickup Details */}
                <fieldset className="space-y-4">
                  <legend className="flex items-center gap-2.5 font-serif text-xl font-semibold text-[#2B1D15]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EAD9] font-sans text-xs font-bold text-[#B25434]">
                      4
                    </span>
                    Event &amp; Pickup Details
                  </legend>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className="block text-sm font-semibold text-[#2B1D15]"
                      >
                        Desired Pickup Date <span className="text-[#B25434]">*</span>
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          id="inquiry-date"
                          type="date"
                          min={minPickupDate}
                          value={values.pickupDate}
                          onChange={(e) => {
                            setValues((prev) => ({ ...prev, pickupDate: e.target.value }))
                            setErrors((prev) => ({ ...prev, pickupDate: undefined }))
                            setSubmitError(null)
                          }}
                          aria-invalid={Boolean(errors.pickupDate) || saturdayWarning}
                          className={`min-h-[46px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2.5 text-sm text-[#2B1D15] focus:bg-[#FFFDF9] ${
                            errors.pickupDate || saturdayWarning
                              ? 'border-[#B25434]'
                              : 'border-[#DFCBB0]'
                          }`}
                        />
                      </div>
                      {saturdayWarning && !errors.pickupDate && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#B25434]">
                          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>
                            Heads up: Proof Home Bakery is closed on Saturdays. Friday pickup runs
                            10 AM–4 PM!
                          </span>
                        </p>
                      )}
                      {errors.pickupDate && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">
                          {errors.pickupDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-servings"
                        className="block text-sm font-semibold text-[#2B1D15]"
                      >
                        Approx. Servings / Quantity <span className="text-[#B25434]">*</span>
                      </label>
                      <input
                        id="inquiry-servings"
                        type="text"
                        placeholder="e.g., 2 loaves, 1 dozen scones, or cake for 16"
                        value={values.servings}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, servings: e.target.value }))
                          setErrors((prev) => ({ ...prev, servings: undefined }))
                          setSubmitError(null)
                        }}
                        aria-invalid={Boolean(errors.servings)}
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-[#FAF5EC]/60 px-3.5 py-2.5 text-sm text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9] ${
                          errors.servings ? 'border-[#B25434]' : 'border-[#DFCBB0]'
                        }`}
                      />
                      {errors.servings && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">
                          {errors.servings}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-sm font-semibold text-[#2B1D15]"
                    >
                      Flavor &amp; Design Notes
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={4}
                      placeholder="Tell Hannah about flavors you love (e.g., Honey Za’atar challah, German Chocolate cake, cranberry orange scones), the occasion, color/decor wishes, or nostalgic favorites you’d love recreated..."
                      value={values.notes}
                      onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-[#DFCBB0] bg-[#FAF5EC]/60 px-3.5 py-3 text-sm leading-relaxed text-[#2B1D15] placeholder:text-[#8E7866] focus:bg-[#FFFDF9]"
                    />
                  </div>
                </fieldset>

                {/* Network / Submission Fallback Alert (never loses customer's details) */}
                {submitError && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-[#B25434]/45 bg-[#FDF0EB] p-4 text-sm text-[#7A3018]"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B25434]" />
                      <div className="space-y-3">
                        <p className="font-medium leading-relaxed">{submitError}</p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <a
                            href={directSmsHref}
                            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#3F5D4F] px-4 py-2 text-xs font-semibold text-[#FFFDF9] transition-colors hover:bg-[#314A3E]"
                          >
                            <MessageSquareText className="h-4 w-4" />
                            Open in SMS (Pre-Filled)
                          </a>
                          <a
                            href={BUSINESS_INFO.facebookUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#D8B6A8] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#7A3018] transition-colors hover:bg-[#FAF5EC]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Message on Facebook
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Bar + Direct SMS Mobile-Friendly Fallback */}
                <div className="space-y-3.5 border-t border-[#EFE3D2] pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-[#6F5A4B]">
                      No upfront payment—Hannah replies personally with a custom quote.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#B25434] px-8 py-3 text-base font-semibold text-[#FFFDF9] shadow-[0_10px_24px_-10px_rgba(178,84,52,0.65)] transition-all hover:bg-[#934227] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Bake Request</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Direct "Text Hannah Directly" Secondary Action */}
                  <div className="flex flex-col items-center justify-between gap-2 rounded-2xl border border-[#E8DBC5] bg-[#FAF5EC]/80 px-4 py-3 text-center sm:flex-row sm:text-left">
                    <span className="text-xs text-[#6F5A4B]">
                      On your phone? Pre-fill your selections right in Messages.
                    </span>
                    <a
                      href={directSmsHref}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-[#3F5D4F] underline decoration-[#3F5D4F]/40 underline-offset-4 transition-colors hover:bg-[#E8F0EB] hover:text-[#233A2F] hover:no-underline"
                    >
                      <MessageSquareText className="h-3.5 w-3.5 shrink-0" />
                      <span>Prefer to text directly? Open in SMS</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Companion Logistics & Direct Messaging Sidebar */}
          <aside className="space-y-5 lg:col-span-4">
            {/* Direct Contact / Social Card */}
            <div className="rounded-[1.5rem] border border-[#E3D5C1] bg-[#FFFDF9] p-5 shadow-2xs sm:p-6">
              <p className="text-xs font-semibold tracking-wider text-[#B25434] uppercase">
                Quick Contact
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#2B1D15]">
                Prefer to message directly?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#533E31]">
                Most local neighbors find Hannah through text, Facebook, or Instagram—feel free to
                send a quick note or follow along for seasonal bakes.
              </p>

              <div className="mt-4 space-y-2.5">
                <a
                  href={directSmsHref}
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#3F5D4F]/35 bg-[#E8F0EB]/65 px-4 py-2.5 text-sm font-semibold text-[#233A2F] transition-colors hover:border-[#3F5D4F] hover:bg-[#E8F0EB]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageSquareText className="h-4 w-4 text-[#3F5D4F]" />
                    Text Hannah Directly (SMS)
                  </span>
                  <span className="text-xs font-normal text-[#3F5D4F]">↗</span>
                </a>

                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#E3D5C1] bg-[#FAF5EC] px-4 py-2.5 text-sm font-semibold text-[#2B1D15] transition-colors hover:border-[#B25434]/50 hover:bg-[#F3EAD9]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-[#B25434]" />
                    Facebook Page &amp; Messenger
                  </span>
                  <span className="text-xs font-normal text-[#6F5A4B]">↗</span>
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[46px] items-center justify-between rounded-xl border border-[#E3D5C1] bg-[#FAF5EC] px-4 py-2.5 text-sm font-semibold text-[#2B1D15] transition-colors hover:border-[#B25434]/50 hover:bg-[#F3EAD9]"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-[#B25434]" />
                    @ProofHomeBakery
                  </span>
                  <span className="text-xs font-normal text-[#6F5A4B]">↗</span>
                </a>
              </div>
            </div>

            {/* Pickup Address & Hours Card */}
            <div
              id="pickup-hours"
              className="scroll-mt-32 rounded-[1.5rem] border border-[#DFCBB0] bg-[#F3EAD9]/85 p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF9] text-[#B25434] ring-1 ring-[#E3D5C1]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#2B1D15]">
                    Mendota Heights Pickup
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#2B1D15]">
                    {BUSINESS_INFO.streetAddress}
                  </p>
                  <p className="text-sm text-[#533E31]">{BUSINESS_INFO.cityState}</p>
                  <p className="mt-1.5 inline-block rounded-full bg-[#FFFDF9] px-2.5 py-0.5 text-xs font-semibold text-[#8E5918] ring-1 ring-[#E3D5C1]">
                    Local Pickup Only • No Delivery
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-[#DFCBB0] pt-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2B1D15]">
                  <Clock className="h-4 w-4 text-[#3F5D4F]" />
                  <span>Weekly Hours</span>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  {BUSINESS_INFO.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-2 rounded-lg bg-[#FFFDF9]/80 px-3 py-2"
                    >
                      <dt className="font-medium text-[#533E31]">{row.days}</dt>
                      <dd
                        className={`font-semibold ${
                          row.closed ? 'text-[#B25434]' : 'text-[#2B1D15]'
                        }`}
                      >
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
