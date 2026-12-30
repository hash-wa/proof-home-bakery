export interface BusinessHourRow {
  day: string
  hours: string
}

export interface BlockedDateEntry {
  date: string
  reason?: string
}

export interface SiteSettingsData {
  topBannerEnabled: boolean
  topBannerText: string
  allergenDisclaimerTitle: string
  allergenDisclaimerBody: string
  cottageFoodNotice: string
  aboutHeading: string
  aboutBody: string
  bakerPortraitUrl?: string
  bakerPortraitAlt?: string
  seasonalBannerEnabled: boolean
  seasonalBadge: string
  seasonalTitle: string
  seasonalDescription: string
  seasonalCutoffNote: string
  seasonalCtaLabel: string
  pickupLocationLabel: string
  googleMapsUrl: string
  googleReviewsUrl: string
  facebookReviewsUrl: string
  businessHours: BusinessHourRow[]
}

export interface HeroSlideItem {
  id: string
  imageUrl: string
  alt: string
  headline: string
  subheadline: string
  ctaLabel: string
}

export interface MenuCategoryImageItem {
  id: string
  imageUrl: string
  alt: string
  caption?: string
}

export interface MenuFeaturedItem {
  id: string
  name: string
  description: string
  priceNote?: string
}

export interface MenuCategoryData {
  id: string
  title: string
  slug: string
  displayOrder: number
  shortDescription: string
  dietaryTags: string[]
  images: MenuCategoryImageItem[]
  featuredItems: MenuFeaturedItem[]
}

export interface OrderFormConfigData {
  acceptingOrders: boolean
  pausedNoticeText: string
  minLeadDays: number
  blockedDates: BlockedDateEntry[]
  depositPolicyText: string
  categoryOptions: string[]
  dietaryCheckboxOptions: string[]
  customNotePlaceholder: string
}

export interface ReviewItem {
  id: string
  reviewerName: string
  itemOrdered?: string
  source: 'Google' | 'Facebook'
  rating: number
  quote: string
}

export interface BakeryPageContent {
  siteSettings: SiteSettingsData
  heroSlides: HeroSlideItem[]
  menuCategories: MenuCategoryData[]
  orderFormConfig: OrderFormConfigData
  reviews: ReviewItem[]
  usingFallbackData: boolean
}
