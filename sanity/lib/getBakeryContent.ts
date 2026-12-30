import type { SanityImageLike } from '@sanity/image-url'
import { sanityFetch } from './client'
import {
  FALLBACK_BAKERY_CONTENT,
  FALLBACK_HERO_SLIDES,
  FALLBACK_MENU_CATEGORIES,
  FALLBACK_ORDER_FORM_CONFIG,
  FALLBACK_REVIEWS,
  FALLBACK_SITE_SETTINGS,
} from './fallbackData'
import { resolveSanityImageUrl } from './image'
import { BAKERY_PAGE_QUERY } from './queries'
import type {
  BakeryPageContent,
  BlockedDateEntry,
  BusinessHourRow,
  HeroSlideItem,
  MenuCategoryData,
  OrderFormConfigData,
  ReviewItem,
  SiteSettingsData,
} from './types'

interface RawSanitySiteSettings extends Partial<SiteSettingsData> {
  bakerPortrait?: (SanityImageLike & { alt?: string }) | null
}

interface RawSanityBakeryPayload {
  siteSettings?: RawSanitySiteSettings | null
  heroCarousel?: {
    slides?: Array<{
      _key?: string
      headline?: string
      subheadline?: string
      ctaLabel?: string
      image?: (SanityImageLike & { alt?: string }) | null
    }> | null
  } | null
  menuCategories?: Array<{
    _id?: string
    title?: string
    slug?: string
    displayOrder?: number
    shortDescription?: string
    dietaryTags?: string[] | null
    images?: Array<SanityImageLike & { _key?: string; alt?: string; caption?: string }> | null
    featuredItems?: Array<{
      _key?: string
      name?: string
      description?: string
      priceNote?: string
    }> | null
  }> | null
  orderFormConfig?: Partial<OrderFormConfigData> | null
  reviews?: Array<{
    _id?: string
    reviewerName?: string
    itemOrdered?: string
    source?: string
    rating?: number
    quote?: string
  }> | null
}

function cleanString(value: string | null | undefined, fallback: string): string {
  const trimmed = value?.trim()
  return trimmed ? trimmed : fallback
}

function cleanHours(rows: BusinessHourRow[] | null | undefined): BusinessHourRow[] {
  if (!Array.isArray(rows) || rows.length === 0) {
    return FALLBACK_SITE_SETTINGS.businessHours
  }
  const valid = rows
    .filter((row) => row?.day?.trim() && row?.hours?.trim())
    .map((row) => ({ day: row.day.trim(), hours: row.hours.trim() }))
  return valid.length > 0 ? valid : FALLBACK_SITE_SETTINGS.businessHours
}

function cleanBlockedDates(rows: BlockedDateEntry[] | null | undefined): BlockedDateEntry[] {
  if (!Array.isArray(rows) || rows.length === 0) return []
  return rows
    .filter((row) => typeof row?.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row.date.trim()))
    .map((row) => ({
      date: row.date.trim(),
      reason: row.reason?.trim() || undefined,
    }))
}

export async function getBakeryContent(): Promise<BakeryPageContent> {
  let raw: RawSanityBakeryPayload | null = null

  try {
    raw = await sanityFetch<RawSanityBakeryPayload>({
      query: BAKERY_PAGE_QUERY,
      revalidate: 60,
    })
  } catch (err) {
    console.warn('[Proof Home Bakery] Falling back to local seed data:', err)
    return FALLBACK_BAKERY_CONTENT
  }

  if (!raw) {
    return FALLBACK_BAKERY_CONTENT
  }

  const rawSettings = raw.siteSettings
  const resolvedPortraitUrl = rawSettings?.bakerPortrait
    ? resolveSanityImageUrl(rawSettings.bakerPortrait, '', 900)
    : ''

  const siteSettings: SiteSettingsData = {
    topBannerEnabled:
      typeof rawSettings?.topBannerEnabled === 'boolean'
        ? rawSettings.topBannerEnabled
        : FALLBACK_SITE_SETTINGS.topBannerEnabled,
    topBannerText: cleanString(rawSettings?.topBannerText, FALLBACK_SITE_SETTINGS.topBannerText),
    allergenDisclaimerTitle: cleanString(
      rawSettings?.allergenDisclaimerTitle,
      FALLBACK_SITE_SETTINGS.allergenDisclaimerTitle,
    ),
    allergenDisclaimerBody: cleanString(
      rawSettings?.allergenDisclaimerBody,
      FALLBACK_SITE_SETTINGS.allergenDisclaimerBody,
    ),
    cottageFoodNotice: cleanString(
      rawSettings?.cottageFoodNotice,
      FALLBACK_SITE_SETTINGS.cottageFoodNotice,
    ),
    aboutHeading: cleanString(rawSettings?.aboutHeading, FALLBACK_SITE_SETTINGS.aboutHeading),
    aboutBody: cleanString(rawSettings?.aboutBody, FALLBACK_SITE_SETTINGS.aboutBody),
    bakerPortraitUrl: resolvedPortraitUrl || undefined,
    bakerPortraitAlt: cleanString(
      rawSettings?.bakerPortrait?.alt,
      'Hannah Hofrichter of Proof Home Bakery in Mendota Heights, MN',
    ),
    seasonalBannerEnabled:
      typeof rawSettings?.seasonalBannerEnabled === 'boolean'
        ? rawSettings.seasonalBannerEnabled
        : FALLBACK_SITE_SETTINGS.seasonalBannerEnabled,
    seasonalBadge: cleanString(rawSettings?.seasonalBadge, FALLBACK_SITE_SETTINGS.seasonalBadge),
    seasonalTitle: cleanString(rawSettings?.seasonalTitle, FALLBACK_SITE_SETTINGS.seasonalTitle),
    seasonalDescription: cleanString(
      rawSettings?.seasonalDescription,
      FALLBACK_SITE_SETTINGS.seasonalDescription,
    ),
    seasonalCutoffNote: cleanString(
      rawSettings?.seasonalCutoffNote,
      FALLBACK_SITE_SETTINGS.seasonalCutoffNote,
    ),
    seasonalCtaLabel: cleanString(
      rawSettings?.seasonalCtaLabel,
      FALLBACK_SITE_SETTINGS.seasonalCtaLabel,
    ),
    pickupLocationLabel: cleanString(
      rawSettings?.pickupLocationLabel,
      FALLBACK_SITE_SETTINGS.pickupLocationLabel,
    ),
    googleMapsUrl: cleanString(rawSettings?.googleMapsUrl, FALLBACK_SITE_SETTINGS.googleMapsUrl),
    googleReviewsUrl: cleanString(
      rawSettings?.googleReviewsUrl,
      FALLBACK_SITE_SETTINGS.googleReviewsUrl,
    ),
    facebookReviewsUrl: cleanString(
      rawSettings?.facebookReviewsUrl,
      FALLBACK_SITE_SETTINGS.facebookReviewsUrl,
    ),
    businessHours: cleanHours(rawSettings?.businessHours),
  }

  const mappedSlides: HeroSlideItem[] =
    raw.heroCarousel?.slides
      ?.map((slide, idx) => {
        const fallback = FALLBACK_HERO_SLIDES[idx % FALLBACK_HERO_SLIDES.length]
        const imageUrl = resolveSanityImageUrl(slide.image, fallback.imageUrl, 1200)
        return {
          id: slide._key || `sanity-slide-${idx}`,
          imageUrl,
          alt: cleanString(slide.image?.alt, fallback.alt),
          headline: cleanString(slide.headline, fallback.headline),
          subheadline: cleanString(slide.subheadline, fallback.subheadline),
          ctaLabel: cleanString(slide.ctaLabel, 'Request a Custom Bake'),
        }
      })
      .filter((s) => Boolean(s.headline && s.imageUrl)) ?? []

  const heroSlides = mappedSlides.length > 0 ? mappedSlides : FALLBACK_HERO_SLIDES

  const mappedCategories: MenuCategoryData[] =
    raw.menuCategories
      ?.map((cat, idx) => {
        const fallbackCat = FALLBACK_MENU_CATEGORIES[idx % FALLBACK_MENU_CATEGORIES.length]
        const mappedImages =
          cat.images
            ?.map((img, imgIdx) => {
              const fallbackImg = fallbackCat.images[imgIdx % fallbackCat.images.length]
              return {
                id: img._key || `cat-${idx}-img-${imgIdx}`,
                imageUrl: resolveSanityImageUrl(img, fallbackImg.imageUrl, 1080),
                alt: cleanString(img.alt, cat.title || fallbackImg.alt),
                caption: img.caption?.trim() || undefined,
              }
            })
            .filter((img) => Boolean(img.imageUrl)) ?? []

        const mappedFeatured =
          cat.featuredItems
            ?.filter((item) => Boolean(item?.name?.trim()))
            .map((item, itemIdx) => ({
              id: item._key || `cat-${idx}-item-${itemIdx}`,
              name: item.name!.trim(),
              description: item.description?.trim() || '',
              priceNote: item.priceNote?.trim() || undefined,
            })) ?? []

        const title = cleanString(cat.title, fallbackCat.title)
        return {
          id: cat._id || `sanity-cat-${idx}`,
          title,
          slug:
            cat.slug?.trim() ||
            title
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, ''),
          displayOrder: typeof cat.displayOrder === 'number' ? cat.displayOrder : idx + 1,
          shortDescription: cleanString(cat.shortDescription, fallbackCat.shortDescription),
          dietaryTags:
            Array.isArray(cat.dietaryTags) && cat.dietaryTags.length > 0
              ? cat.dietaryTags.filter((tag) => Boolean(tag?.trim()))
              : fallbackCat.dietaryTags,
          images: mappedImages.length > 0 ? mappedImages : fallbackCat.images,
          featuredItems: mappedFeatured,
        }
      })
      .filter((cat) => Boolean(cat.title)) ?? []

  const menuCategories =
    mappedCategories.length > 0 ? mappedCategories : FALLBACK_MENU_CATEGORIES

  const rawForm = raw.orderFormConfig
  const parsedMinLead =
    typeof rawForm?.minLeadDays === 'number' &&
    Number.isFinite(rawForm.minLeadDays) &&
    rawForm.minLeadDays >= 1
      ? Math.min(30, Math.round(rawForm.minLeadDays))
      : FALLBACK_ORDER_FORM_CONFIG.minLeadDays

  const orderFormConfig: OrderFormConfigData = {
    acceptingOrders:
      typeof rawForm?.acceptingOrders === 'boolean'
        ? rawForm.acceptingOrders
        : FALLBACK_ORDER_FORM_CONFIG.acceptingOrders,
    pausedNoticeText: cleanString(
      rawForm?.pausedNoticeText,
      FALLBACK_ORDER_FORM_CONFIG.pausedNoticeText,
    ),
    minLeadDays: parsedMinLead,
    blockedDates: cleanBlockedDates(rawForm?.blockedDates),
    depositPolicyText: cleanString(
      rawForm?.depositPolicyText,
      FALLBACK_ORDER_FORM_CONFIG.depositPolicyText,
    ),
    categoryOptions:
      Array.isArray(rawForm?.categoryOptions) && rawForm.categoryOptions.length > 0
        ? rawForm.categoryOptions.filter((o) => Boolean(o?.trim()))
        : mappedCategories.length > 0
          ? [...mappedCategories.map((c) => c.title), 'Other / Custom Request']
          : FALLBACK_ORDER_FORM_CONFIG.categoryOptions,
    dietaryCheckboxOptions:
      Array.isArray(rawForm?.dietaryCheckboxOptions) && rawForm.dietaryCheckboxOptions.length > 0
        ? rawForm.dietaryCheckboxOptions.filter((o) => Boolean(o?.trim()))
        : FALLBACK_ORDER_FORM_CONFIG.dietaryCheckboxOptions,
    customNotePlaceholder: cleanString(
      rawForm?.customNotePlaceholder,
      FALLBACK_ORDER_FORM_CONFIG.customNotePlaceholder,
    ),
  }

  const mappedReviews: ReviewItem[] =
    raw.reviews
      ?.filter((r) => Boolean(r?.reviewerName?.trim() && r?.quote?.trim()))
      .map((r, idx) => ({
        id: r._id || `sanity-review-${idx}`,
        reviewerName: r.reviewerName!.trim(),
        itemOrdered: r.itemOrdered?.trim() || undefined,
        source: r.source === 'Facebook' ? 'Facebook' : 'Google',
        rating: typeof r.rating === 'number' ? Math.min(5, Math.max(1, r.rating)) : 5,
        quote: r.quote!.trim(),
      })) ?? []

  const reviews = mappedReviews.length > 0 ? mappedReviews : FALLBACK_REVIEWS

  const hasAnySanityDoc = Boolean(
    raw.siteSettings ||
      mappedSlides.length > 0 ||
      mappedCategories.length > 0 ||
      raw.orderFormConfig ||
      mappedReviews.length > 0,
  )

  return {
    siteSettings,
    heroSlides,
    menuCategories,
    orderFormConfig,
    reviews,
    usingFallbackData: !hasAnySanityDoc,
  }
}
