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
  type DesignVersionId,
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
  theme?: DesignVersionId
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

interface ThemeTokens {
  sectionBg: string
  headingFont: string
  eyebrowPill: string
  accentText: string
  primaryHeading: string
  bodyText: string
  mutedText: string
  card: string
  inputBg: string
  inputBorder: string
  stepBadge: string
  dietaryStepBadge: string
  primaryBtn: string
  selectedItemCard: string
  selectedItemCheck: string
  selectedItemPill: string
  selectedDietaryPill: string
  selectedDietaryCheck: string
  selectedContactCard: string
  selectedContactIcon: string
  smsBanner: string
  smsLink: string
  pickupCard: string
  sidebarCard: string
}

const THEME_TOKENS: Record<DesignVersionId, ThemeTokens> = {
  v1: {
    sectionBg: '',
    headingFont: 'font-fraunces',
    eyebrowPill: 'border-[#E3D5C1] bg-[#FFFDF9] text-[#B25434]',
    accentText: 'text-[#B25434]',
    primaryHeading: 'text-[#2B1D15]',
    bodyText: 'text-[#533E31]',
    mutedText: 'text-[#6F5A4B]',
    card: 'rounded-[1.75rem] border-[#E3D5C1] bg-[#FFFDF9] shadow-[0_20px_48px_-28px_rgba(43,29,21,0.28)]',
    inputBg: 'bg-[#FAF5EC]/60 focus:bg-[#FFFDF9]',
    inputBorder: 'border-[#DFCBB0]',
    stepBadge: 'bg-[#F3EAD9] text-[#B25434]',
    dietaryStepBadge: 'bg-[#E8F0EB] text-[#3F5D4F]',
    primaryBtn:
      'bg-[#B25434] text-[#FFFDF9] shadow-[0_10px_24px_-10px_rgba(178,84,52,0.65)] hover:bg-[#934227]',
    selectedItemCard: 'border-[#B25434] bg-[#FBF1E9] ring-2 ring-[#B25434]/20',
    selectedItemCheck: 'border-[#B25434] bg-[#B25434] text-[#FFFDF9]',
    selectedItemPill: 'bg-[#B25434]/12 text-[#934227]',
    selectedDietaryPill: 'border-[#3F5D4F] bg-[#3F5D4F] text-[#FFFDF9] ring-2 ring-[#3F5D4F]/20',
    selectedDietaryCheck: 'border-[#FFFDF9] bg-[#FFFDF9] text-[#3F5D4F]',
    selectedContactCard: 'border-[#B25434] bg-[#FBF1E9] ring-1 ring-[#B25434]/30',
    selectedContactIcon: 'bg-[#B25434] text-[#FFFDF9]',
    smsBanner: 'border-[#E8DBC5] bg-[#FAF5EC]/80',
    smsLink: 'text-[#3F5D4F] decoration-[#3F5D4F]/40 hover:bg-[#E8F0EB] hover:text-[#233A2F]',
    pickupCard: 'border-[#DFCBB0] bg-[#F3EAD9]/85',
    sidebarCard: 'border-[#E3D5C1] bg-[#FFFDF9]',
  },
  v2: {
    sectionBg: 'bg-[#F5EFE6]',
    headingFont: 'font-playfair',
    eyebrowPill: 'border-[#DDD1BF] bg-[#FFFDF9] text-[#6B442E]',
    accentText: 'text-[#6B442E]',
    primaryHeading: 'text-[#2B1D15]',
    bodyText: 'text-[#523F33]',
    mutedText: 'text-[#715E51]',
    card: 'rounded-2xl border-[#DDD1BF] bg-[#FFFDF9] shadow-[0_18px_42px_-26px_rgba(43,29,21,0.22)]',
    inputBg: 'bg-[#FAF7F2] focus:bg-white',
    inputBorder: 'border-[#D9CBB7]',
    stepBadge: 'bg-[#EDE3D4] text-[#5C3A28]',
    dietaryStepBadge: 'bg-[#EDE3D4] text-[#5C3A28]',
    primaryBtn:
      'bg-[#5C3A28] text-[#FFFDF9] shadow-[0_10px_24px_-12px_rgba(43,29,21,0.55)] hover:bg-[#43291C]',
    selectedItemCard: 'border-[#5C3A28] bg-[#F7F1E8] ring-2 ring-[#5C3A28]/15',
    selectedItemCheck: 'border-[#5C3A28] bg-[#5C3A28] text-[#FFFDF9]',
    selectedItemPill: 'bg-[#5C3A28]/12 text-[#43291C]',
    selectedDietaryPill: 'border-[#5C3A28] bg-[#5C3A28] text-[#FFFDF9] ring-2 ring-[#5C3A28]/20',
    selectedDietaryCheck: 'border-[#FFFDF9] bg-[#FFFDF9] text-[#5C3A28]',
    selectedContactCard: 'border-[#5C3A28] bg-[#F7F1E8] ring-1 ring-[#5C3A28]/25',
    selectedContactIcon: 'bg-[#5C3A28] text-[#FFFDF9]',
    smsBanner: 'border-[#DDD1BF] bg-[#FAF7F2]',
    smsLink: 'text-[#5C3A28] decoration-[#5C3A28]/40 hover:bg-[#EDE3D4] hover:text-[#2B1D15]',
    pickupCard: 'border-[#DDD1BF] bg-[#EFE6D8]',
    sidebarCard: 'border-[#DDD1BF] bg-[#FFFDF9]',
  },
  v3: {
    sectionBg: 'bg-[#FAFAF8] border-t border-[#EAE6DF]',
    headingFont: 'font-cormorant',
    eyebrowPill: 'border-[#E5E0D7] bg-white text-[#6D5E4D]',
    accentText: 'text-[#8C6A3D]',
    primaryHeading: 'text-[#1D1A17]',
    bodyText: 'text-[#4F4A44]',
    mutedText: 'text-[#6D675F]',
    card: 'rounded-2xl border-[#E6E2DA] bg-white shadow-[0_12px_32px_-24px_rgba(29,26,23,0.16)]',
    inputBg: 'bg-[#FAFAF8] focus:bg-white',
    inputBorder: 'border-[#DDD8CE]',
    stepBadge: 'bg-[#F2EFE9] text-[#1D1A17]',
    dietaryStepBadge: 'bg-[#F2EFE9] text-[#1D1A17]',
    primaryBtn: 'bg-[#1D1A17] text-white shadow-sm hover:bg-[#342F2A]',
    selectedItemCard: 'border-[#1D1A17] bg-[#F7F5F0] ring-1 ring-[#1D1A17]/20',
    selectedItemCheck: 'border-[#1D1A17] bg-[#1D1A17] text-white',
    selectedItemPill: 'bg-[#1D1A17]/10 text-[#1D1A17]',
    selectedDietaryPill: 'border-[#1D1A17] bg-[#1D1A17] text-white ring-1 ring-[#1D1A17]/20',
    selectedDietaryCheck: 'border-white bg-white text-[#1D1A17]',
    selectedContactCard: 'border-[#1D1A17] bg-[#F7F5F0] ring-1 ring-[#1D1A17]/20',
    selectedContactIcon: 'bg-[#1D1A17] text-white',
    smsBanner: 'border-[#E6E2DA] bg-[#FAFAF8]',
    smsLink: 'text-[#1D1A17] decoration-[#1D1A17]/35 hover:bg-[#EFECE6]',
    pickupCard: 'border-[#E6E2DA] bg-[#F5F2EC]',
    sidebarCard: 'border-[#E6E2DA] bg-white',
  },
  v4: {
    sectionBg: 'bg-[#F6EFE9]',
    headingFont: 'font-playfair',
    eyebrowPill: 'border-[#E2D3C6] bg-[#FDFBF9] text-[#8E6A52]',
    accentText: 'text-[#8E6A52]',
    primaryHeading: 'text-[#31231E]',
    bodyText: 'text-[#5B4840]',
    mutedText: 'text-[#756158]',
    card: 'rounded-[2rem] border-[#E4D6CA] bg-[#FDFBF9] shadow-[0_24px_56px_-32px_rgba(49,35,30,0.22)]',
    inputBg: 'bg-[#F9F4EF] focus:bg-[#FDFBF9]',
    inputBorder: 'border-[#DFCFC2]',
    stepBadge: 'bg-[#EFE3D8] text-[#7A5944]',
    dietaryStepBadge: 'bg-[#EFE3D8] text-[#7A5944]',
    primaryBtn:
      'bg-[#382721] text-[#FDFBF9] shadow-[0_12px_28px_-14px_rgba(49,35,30,0.55)] hover:bg-[#4F3830]',
    selectedItemCard: 'border-[#9B775E] bg-[#F6ECE3] ring-2 ring-[#9B775E]/20',
    selectedItemCheck: 'border-[#382721] bg-[#382721] text-[#FDFBF9]',
    selectedItemPill: 'bg-[#9B775E]/15 text-[#664A37]',
    selectedDietaryPill: 'border-[#382721] bg-[#382721] text-[#FDFBF9] ring-2 ring-[#382721]/15',
    selectedDietaryCheck: 'border-[#FDFBF9] bg-[#FDFBF9] text-[#382721]',
    selectedContactCard: 'border-[#9B775E] bg-[#F6ECE3] ring-1 ring-[#9B775E]/30',
    selectedContactIcon: 'bg-[#382721] text-[#FDFBF9]',
    smsBanner: 'border-[#E4D6CA] bg-[#F7F0E9]',
    smsLink: 'text-[#382721] decoration-[#9B775E]/60 hover:bg-[#EFE3D8]',
    pickupCard: 'border-[#DECFC2] bg-[#ECE0D5]/80',
    sidebarCard: 'border-[#E4D6CA] bg-[#FDFBF9]',
  },
  v5: {
    sectionBg: 'bg-[#F4F8F7]',
    headingFont: 'font-fraunces',
    eyebrowPill: 'border-[#BFE3DF] bg-white text-[#174447]',
    accentText: 'text-[#174447]',
    primaryHeading: 'text-[#162C2E]',
    bodyText: 'text-[#3E5557]',
    mutedText: 'text-[#556E70]',
    card: 'rounded-[2rem] border-[#CFE3E1] bg-white shadow-[0_20px_50px_-30px_rgba(22,44,46,0.22)]',
    inputBg: 'bg-[#F6FAF9] focus:bg-white',
    inputBorder: 'border-[#C8DFDD]',
    stepBadge: 'bg-[#DFF5F4] text-[#174447]',
    dietaryStepBadge: 'bg-[#DFF5F4] text-[#174447]',
    primaryBtn:
      'bg-[#C67242] text-white shadow-[0_12px_26px_-12px_rgba(198,114,66,0.65)] hover:bg-[#A95D32]',
    selectedItemCard: 'border-[#174447] bg-[#ECF8F7] ring-2 ring-[#174447]/15',
    selectedItemCheck: 'border-[#174447] bg-[#174447] text-white',
    selectedItemPill: 'bg-[#65DFDF]/35 text-[#143739]',
    selectedDietaryPill: 'border-[#174447] bg-[#174447] text-white ring-2 ring-[#174447]/20',
    selectedDietaryCheck: 'border-[#65DFDF] bg-[#65DFDF] text-[#143739]',
    selectedContactCard: 'border-[#174447] bg-[#ECF8F7] ring-1 ring-[#174447]/25',
    selectedContactIcon: 'bg-[#174447] text-white',
    smsBanner: 'border-[#CFE3E1] bg-[#F2F9F8]',
    smsLink: 'text-[#174447] decoration-[#174447]/40 hover:bg-[#DFF5F4]',
    pickupCard: 'border-[#C2DFDC] bg-[#E7F4F3]',
    sidebarCard: 'border-[#CFE3E1] bg-white',
  },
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

export function InquiryForm({ preselection, theme = 'v1' }: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null)
  const [preselectBanner, setPreselectBanner] = useState<string | null>(null)
  const [isPulsing, setIsPulsing] = useState(false)

  const t = THEME_TOKENS[theme]
  const formCardRef = useRef<HTMLDivElement>(null)
  const otherDietaryInputRef = useRef<HTMLInputElement>(null)
  const minPickupDate = useMemo(() => getLocalISODate(1), [])
  const deliveryConfig = useMemo(() => getDeliveryConfig(), [])

  const directSmsHref = useMemo(
    () => buildDirectSmsHref(submittedData ?? values, deliveryConfig.bakeryPhone),
    [submittedData, values, deliveryConfig.bakeryPhone],
  )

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
    <section id="inquire" className={`py-16 sm:py-20 lg:py-24 ${t.sectionBg}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase ${t.eyebrowPill}`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Custom Bake Inquiry</span>
          </div>

          <h2
            className={`mt-4 ${t.headingFont} text-3xl leading-tight font-semibold sm:text-4xl ${t.primaryHeading}`}
          >
            Request a Custom Bake
          </h2>

          <p className={`mt-3 text-base leading-relaxed ${t.bodyText}`}>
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
            className={`scroll-mt-32 border p-5 sm:p-8 lg:col-span-8 ${t.card} ${
              isPulsing ? 'animate-form-highlight' : ''
            }`}
          >
            {submittedData ? (
              <div role="status" aria-live="polite" className="py-2">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0EB] text-[#3F5D4F]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#3F5D4F] uppercase">
                      Request Sent
                    </p>
                    <h3
                      className={`mt-0.5 ${t.headingFont} text-2xl font-semibold sm:text-3xl ${t.primaryHeading}`}
                    >
                      Thank you, {submittedData.name}!
                    </h3>
                  </div>
                </div>

                <p className={`mt-4 text-base leading-relaxed ${t.bodyText}`}>
                  Thank you! Your request has been sent to Hannah. She reviews every custom bake
                  personally and will reply soon with a quote.
                </p>

                <div className={`mt-6 rounded-2xl border p-5 ${t.smsBanner}`}>
                  <p className={`text-xs font-semibold tracking-wider uppercase ${t.mutedText}`}>
                    Your Bake Request Summary
                  </p>
                  <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className={`text-xs ${t.mutedText}`}>Bakes Requested</dt>
                      <dd className={`mt-0.5 font-semibold ${t.primaryHeading}`}>
                        {submittedData.itemTypes.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-xs ${t.mutedText}`}>Desired Pickup Date</dt>
                      <dd className={`mt-0.5 font-semibold ${t.primaryHeading}`}>
                        {formatReadableDate(submittedData.pickupDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-xs ${t.mutedText}`}>Dietary &amp; Allergy Needs</dt>
                      <dd className={`mt-0.5 font-semibold ${t.primaryHeading}`}>
                        {submittedData.dietaryNeeds.join(', ')}
                        {submittedData.dietaryNeeds.includes('Other') &&
                          submittedData.otherDietaryText &&
                          ` (${submittedData.otherDietaryText})`}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-xs ${t.mutedText}`}>Servings / Quantity</dt>
                      <dd className={`mt-0.5 font-semibold ${t.primaryHeading}`}>
                        {submittedData.servings}
                      </dd>
                    </div>
                    <div>
                      <dt className={`text-xs ${t.mutedText}`}>Preferred Reply Method</dt>
                      <dd className={`mt-0.5 font-semibold ${t.primaryHeading}`}>
                        {submittedData.preferredContact}
                        {submittedData.phone ? ` • ${submittedData.phone}` : ''}
                        {submittedData.email ? ` • ${submittedData.email}` : ''}
                      </dd>
                    </div>
                    {submittedData.notes && (
                      <div className="sm:col-span-2">
                        <dt className={`text-xs ${t.mutedText}`}>Flavor &amp; Design Notes</dt>
                        <dd className={`mt-0.5 whitespace-pre-line ${t.bodyText}`}>
                          {submittedData.notes}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className={`mt-5 rounded-xl px-4 py-3 text-xs leading-relaxed ${t.pickupCard} ${t.bodyText}`}>
                  <strong className={`font-semibold ${t.primaryHeading}`}>What happens next:</strong>{' '}
                  No payment is collected now. Once you approve Hannah&rsquo;s custom quote, large
                  or custom orders are confirmed on the calendar with a deposit. Local pickup is at{' '}
                  {BUSINESS_INFO.fullAddress} (closed Saturdays).
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${t.primaryBtn}`}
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
                    className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${t.smsBanner} ${t.primaryHeading}`}
                  >
                    <MessageCircle className={`h-4 w-4 ${t.accentText}`} />
                    Say Hi on Facebook
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Spam-blocking Honeypot Field */}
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
                  <div
                    className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${t.pickupCard} ${t.primaryHeading}`}
                  >
                    <p className="flex items-center gap-2 font-medium">
                      <Sparkles className={`h-4 w-4 shrink-0 ${t.accentText}`} />
                      <span>{preselectBanner}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreselectBanner(null)}
                      className={`text-xs font-semibold ${t.mutedText} hover:opacity-80`}
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-[#B25434]/40 bg-[#FDF0EB] px-4 py-3.5 text-sm text-[#7A3018]"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B25434]" />
                    <p className="font-semibold">
                      Please review {errorCount} highlighted{' '}
                      {errorCount === 1 ? 'field' : 'fields'} below before sending your inquiry.
                    </p>
                  </div>
                )}

                {/* GROUP 1: Contact Info */}
                <fieldset className="space-y-4">
                  <legend
                    className={`flex items-center gap-2.5 ${t.headingFont} text-xl font-semibold ${t.primaryHeading}`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-sans text-xs font-bold ${t.stepBadge}`}
                    >
                      1
                    </span>
                    Your Contact Info
                  </legend>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inquiry-name"
                        className={`block text-sm font-semibold ${t.primaryHeading}`}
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${
                          errors.name ? 'border-[#B25434]' : t.inputBorder
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className={`block text-sm font-semibold ${t.primaryHeading}`}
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${
                          errors.email ? 'border-[#B25434]' : t.inputBorder
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className={`block text-sm font-semibold ${t.primaryHeading}`}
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${
                          errors.phone ? 'border-[#B25434]' : t.inputBorder
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#B25434]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className={`block text-sm font-semibold ${t.primaryHeading}`}>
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
                                ? `${t.selectedContactCard} ${t.primaryHeading}`
                                : `${t.inputBorder} bg-white/70 ${t.bodyText} hover:opacity-95`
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
                                selected ? t.selectedContactIcon : t.stepBadge
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="min-w-0 leading-tight">
                              <span className={`block text-sm font-semibold ${t.primaryHeading}`}>
                                {value}
                              </span>
                              <span className={`block text-[11px] ${t.mutedText}`}>{hint}</span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>
                </fieldset>

                <hr className={t.inputBorder} />

                {/* GROUP 2: Item Type */}
                <fieldset className="space-y-3">
                  <legend
                    className={`flex items-center gap-2.5 ${t.headingFont} text-xl font-semibold ${t.primaryHeading}`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-sans text-xs font-bold ${t.stepBadge}`}
                    >
                      2
                    </span>
                    What would you like baked? <span className="text-base text-[#B25434]">*</span>
                  </legend>
                  <p className={`text-xs ${t.mutedText}`}>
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
                              ? `${t.selectedItemCard} shadow-xs`
                              : `${t.inputBorder} bg-white/80 hover:opacity-95`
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
                              checked ? t.selectedItemCheck : `${t.inputBorder} bg-white`
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                          <span className="min-w-0 flex-1 leading-snug">
                            <span className="flex items-center justify-between gap-2">
                              <span className={`text-sm font-semibold ${t.primaryHeading}`}>
                                {item.value}
                              </span>
                              {checked && (
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${t.selectedItemPill}`}
                                >
                                  Selected
                                </span>
                              )}
                            </span>
                            <span className={`mt-0.5 block text-xs ${t.mutedText}`}>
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

                <hr className={t.inputBorder} />

                {/* GROUP 3: Dietary & Allergy Needs */}
                <fieldset className="space-y-3">
                  <legend
                    className={`flex w-full flex-wrap items-center justify-between gap-2 ${t.headingFont} text-xl font-semibold ${t.primaryHeading}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full font-sans text-xs font-bold ${t.dietaryStepBadge}`}
                      >
                        3
                      </span>
                      Dietary &amp; Allergy Needs
                    </span>
                    {values.dietaryNeeds.length > 0 && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-sans text-xs font-semibold ${t.dietaryStepBadge}`}
                      >
                        {values.dietaryNeeds.includes('Standard / No Restrictions')
                          ? 'Standard recipe'
                          : `${values.dietaryNeeds.length} selected`}
                      </span>
                    )}
                  </legend>
                  <p className={`text-xs ${t.mutedText}`}>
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
                              ? `${t.selectedDietaryPill} shadow-xs`
                              : `${t.inputBorder} bg-white ${t.bodyText} hover:opacity-90`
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
                              checked ? t.selectedDietaryCheck : `${t.inputBorder} bg-white`
                            }`}
                          >
                            {checked && <Check className="h-2.5 w-2.5 stroke-[3.25]" />}
                          </span>
                          <span>{option}</span>
                        </label>
                      )
                    })}
                  </div>

                  <div className="pt-1">
                    <label
                      htmlFor="inquiry-other-dietary"
                      className={`block text-xs font-semibold ${t.bodyText}`}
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
                      className={`mt-1.5 min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${
                        errors.otherDietaryText ? 'border-[#B25434]' : t.inputBorder
                      }`}
                    />
                    {errors.otherDietaryText && (
                      <p className="mt-1 text-xs font-medium text-[#B25434]">
                        {errors.otherDietaryText}
                      </p>
                    )}
                  </div>
                </fieldset>

                <hr className={t.inputBorder} />

                {/* GROUP 4: Event / Pickup Details */}
                <fieldset className="space-y-4">
                  <legend
                    className={`flex items-center gap-2.5 ${t.headingFont} text-xl font-semibold ${t.primaryHeading}`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-sans text-xs font-bold ${t.stepBadge}`}
                    >
                      4
                    </span>
                    Event &amp; Pickup Details
                  </legend>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-date"
                        className={`block text-sm font-semibold ${t.primaryHeading}`}
                      >
                        Desired Pickup Date <span className="text-[#B25434]">*</span>
                      </label>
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm ${t.inputBg} ${t.primaryHeading} ${
                          errors.pickupDate || saturdayWarning
                            ? 'border-[#B25434]'
                            : t.inputBorder
                        }`}
                      />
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
                        className={`block text-sm font-semibold ${t.primaryHeading}`}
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
                        className={`mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${
                          errors.servings ? 'border-[#B25434]' : t.inputBorder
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
                      className={`block text-sm font-semibold ${t.primaryHeading}`}
                    >
                      Flavor &amp; Design Notes
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={4}
                      placeholder="Tell Hannah about flavors you love (e.g., Honey Za’atar challah, German Chocolate cake, cranberry orange scones), the occasion, color/decor wishes, or nostalgic favorites..."
                      value={values.notes}
                      onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-3 text-sm leading-relaxed placeholder:opacity-60 ${t.inputBg} ${t.primaryHeading} ${t.inputBorder}`}
                    />
                  </div>
                </fieldset>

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
                <div className={`space-y-3.5 border-t pt-5 ${t.inputBorder}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className={`text-xs leading-relaxed ${t.mutedText}`}>
                      No upfront payment—Hannah replies personally with a custom quote.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className={`inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-semibold transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 ${t.primaryBtn}`}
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

                  <div
                    className={`flex flex-col items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-center sm:flex-row sm:text-left ${t.smsBanner}`}
                  >
                    <span className={`text-xs ${t.mutedText}`}>
                      On your phone? Pre-fill your selections right in Messages.
                    </span>
                    <a
                      href={directSmsHref}
                      className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold underline underline-offset-4 transition-colors hover:no-underline ${t.smsLink}`}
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
            <div className={`rounded-[1.5rem] border p-5 shadow-2xs sm:p-6 ${t.sidebarCard}`}>
              <p className={`text-xs font-semibold tracking-wider uppercase ${t.accentText}`}>
                Quick Contact
              </p>
              <h3 className={`mt-1 ${t.headingFont} text-xl font-semibold ${t.primaryHeading}`}>
                Prefer to message directly?
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${t.bodyText}`}>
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
                  className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${t.smsBanner} ${t.primaryHeading}`}
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className={`h-4 w-4 ${t.accentText}`} />
                    Facebook Page &amp; Messenger
                  </span>
                  <span className={`text-xs font-normal ${t.mutedText}`}>↗</span>
                </a>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${t.smsBanner} ${t.primaryHeading}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className={`h-4 w-4 ${t.accentText}`} />
                    @ProofHomeBakery
                  </span>
                  <span className={`text-xs font-normal ${t.mutedText}`}>↗</span>
                </a>
              </div>
            </div>

            <div
              id="pickup-hours"
              className={`scroll-mt-32 rounded-[1.5rem] border p-5 sm:p-6 ${t.pickupCard}`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-black/5 ${t.accentText}`}
                >
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className={`${t.headingFont} text-lg font-semibold ${t.primaryHeading}`}>
                    Mendota Heights Pickup
                  </h3>
                  <p className={`mt-1 text-sm font-medium ${t.primaryHeading}`}>
                    {BUSINESS_INFO.streetAddress}
                  </p>
                  <p className={`text-sm ${t.bodyText}`}>{BUSINESS_INFO.cityState}</p>
                  <p className="mt-1.5 inline-block rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#6F4C1E] ring-1 ring-black/8">
                    Local Pickup Only • No Delivery
                  </p>
                </div>
              </div>

              <div className={`mt-5 border-t pt-4 ${t.inputBorder}`}>
                <div className={`flex items-center gap-2 text-sm font-semibold ${t.primaryHeading}`}>
                  <Clock className={`h-4 w-4 ${t.accentText}`} />
                  <span>Weekly Hours</span>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  {BUSINESS_INFO.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white/80 px-3 py-2"
                    >
                      <dt className={`font-medium ${t.bodyText}`}>{row.days}</dt>
                      <dd
                        className={`font-semibold ${
                          row.closed ? 'text-[#B25434]' : t.primaryHeading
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
