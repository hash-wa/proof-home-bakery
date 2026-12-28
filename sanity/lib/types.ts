export interface SanityImageObject {
  _type?: 'image'
  asset?: {
    _ref?: string
    _type?: 'reference'
    url?: string
  }
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  crop?: {
    top: number
    bottom: number
    left: number
    right: number
  }
  alt?: string
  caption?: string
}

export interface BusinessHourRow {
  day: string
  hours: string
}

export interface SiteSettingsData {
  topBannerEnabled: boolean
  topBannerText: string
  allergenDisclaimerTitle: string
  allergenDisclaimerBody: string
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
  depositPolicyText: string
  categoryOptions: string[]
  dietaryCheckboxOptions: string[]
  customNotePlaceholder: string
}

export interface ReviewItem {
  id: string
  reviewerName: string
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
