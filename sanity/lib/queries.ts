export const BAKERY_PAGE_QUERY = `{
  "siteSettings": *[_type == "siteSettings"][0]{
    topBannerEnabled,
    topBannerText,
    allergenDisclaimerTitle,
    allergenDisclaimerBody,
    pickupLocationLabel,
    googleMapsUrl,
    googleReviewsUrl,
    facebookReviewsUrl,
    businessHours[]{
      day,
      hours
    }
  },
  "heroCarousel": *[_type == "heroCarousel"][0]{
    slides[]{
      _key,
      headline,
      subheadline,
      ctaLabel,
      image{
        ...,
        asset->
      }
    }
  },
  "menuCategories": *[_type == "menuCategory"] | order(displayOrder asc, _createdAt asc){
    _id,
    title,
    "slug": slug.current,
    displayOrder,
    shortDescription,
    dietaryTags,
    images[]{
      _key,
      alt,
      caption,
      asset->,
      hotspot,
      crop
    },
    featuredItems[]{
      _key,
      name,
      description,
      priceNote
    }
  },
  "orderFormConfig": *[_type == "orderFormConfig"][0]{
    acceptingOrders,
    pausedNoticeText,
    depositPolicyText,
    categoryOptions,
    dietaryCheckboxOptions,
    customNotePlaceholder
  },
  "reviews": *[_type == "review"] | order(_createdAt desc){
    _id,
    reviewerName,
    source,
    rating,
    quote
  }
}`
