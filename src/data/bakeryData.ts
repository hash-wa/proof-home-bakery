export type ItemTypeOption =
  | 'Challah'
  | 'Sandwich Bread'
  | 'Custom Cake'
  | 'Scones / Muffins / Donuts'
  | 'Other / Custom Request'

export type DietaryOption =
  | 'Standard / No Restrictions'
  | 'Gluten-Free'
  | 'Dairy-Free'
  | 'Vegan'
  | 'Keto'
  | 'Paleo'
  | 'Nut-Free'
  | 'Other'

export type ContactMethod = 'Text' | 'Email' | 'Facebook Message'

export interface SpecialtyGalleryImage {
  src: string
  alt: string
  caption: string
}

export interface SpecialtyCategory {
  id: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  image: string
  imageAlt: string
  imageCaption: string
  gallery?: SpecialtyGalleryImage[]
  preselectItem: ItemTypeOption
  preselectDietary?: DietaryOption
  ctaLabel: string
}

export interface DietaryBadgeItem {
  id: string
  title: string
  shortNote: string
  formOption: DietaryOption
}

export interface PolicyItem {
  id: string
  title: string
  summary: string
  details: string
  icon: 'clock' | 'sparkles' | 'shield' | 'mapPin'
}

export const BUSINESS_INFO = {
  name: 'Proof Home Bakery',
  owner: 'Hannah Hofrichter',
  established: 2016,
  streetAddress: '1627 Pamela Ln',
  cityState: 'Mendota Heights, MN',
  fullAddress: '1627 Pamela Ln, Mendota Heights, MN',
  pickupNote: 'Local pickup only — no delivery',
  facebookUrl: 'https://www.facebook.com/ProofHomeBakery',
  facebookHandle: 'facebook.com/ProofHomeBakery',
  instagramUrl: 'https://www.instagram.com/ProofHomeBakery',
  instagramHandle: 'instagram.com/ProofHomeBakery',
  hours: [
    { days: 'Sunday – Thursday', time: '10:00 AM – 10:00 PM', closed: false },
    { days: 'Friday', time: '10:00 AM – 4:00 PM', closed: false },
    { days: 'Saturday', time: 'Closed', closed: true },
  ],
} as const

export const NAV_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Menu & Specialties', href: '#specialties' },
  { label: 'Dietary Options', href: '#dietary' },
  { label: 'Order Policies', href: '#policies' },
] as const

export const DIETARY_HIGHLIGHTS: DietaryBadgeItem[] = [
  {
    id: 'gluten-free',
    title: 'Gluten-Free',
    shortNote: 'Custom flour blends crafted for tender crumb & genuine lift.',
    formOption: 'Gluten-Free',
  },
  {
    id: 'dairy-free',
    title: 'Dairy-Free',
    shortNote: 'Rich frostings, breads, and pastries without butter or milk.',
    formOption: 'Dairy-Free',
  },
  {
    id: 'vegan',
    title: 'Vegan',
    shortNote: 'Plant-based bakes with zero compromise on moisture or richness.',
    formOption: 'Vegan',
  },
  {
    id: 'keto',
    title: 'Keto',
    shortNote: 'Low-carb, sugar-conscious treats tailored to your macros.',
    formOption: 'Keto',
  },
  {
    id: 'paleo',
    title: 'Paleo',
    shortNote: 'Grain-free, unrefined bakes made with whole pantry ingredients.',
    formOption: 'Paleo',
  },
  {
    id: 'single-ingredient',
    title: 'Single-Ingredient Eliminations',
    shortNote: 'Need egg-free, nut-free, soy-free, or seed-free? Just ask.',
    formOption: 'Other',
  },
]

export const SPECIALTY_CATEGORIES: SpecialtyCategory[] = [
  {
    id: 'challah-breads',
    title: 'Signature Challah & Artisan Breads',
    subtitle: 'Hand-braided & hearth-warm',
    description:
      'Rooted in Hannah’s family challah tradition—golden, pillowy braided loaves alongside creative flavor twists like Honey Za’atar, everyday sandwich loaves, and thoughtfully adapted gluten-free breads.',
    highlights: [
      'Traditional family-recipe braided challah',
      'Savory & sweet twists (like Honey Za’atar)',
      'Soft homemade sandwich loaves & GF breads',
    ],
    image: '/images/honey-zaatar-chellah.jpg',
    imageAlt: "Honey Za'atar Braided Challah by Proof Home Bakery",
    imageCaption: 'Honey Za’atar Challah — glazed, herb-dusted, and braided by hand',
    preselectItem: 'Challah',
    ctaLabel: 'Inquire About Breads & Challah',
  },
  {
    id: 'celebration-cakes',
    title: 'Custom Celebration Cakes',
    subtitle: 'Scratch-made centerpieces',
    description:
      'Rich, deeply flavorful layer cakes—like classic German Chocolate Cake with toasted pecan-coconut frosting—baked from scratch for birthdays, anniversaries, holidays, and dietary-restricted celebrations so everyone gets a slice.',
    highlights: [
      'Scratch sponges & homemade fillings/frostings',
      'German Chocolate, classic vanilla, rich cocoa & custom pairings',
      'Easily adapted for gluten-free, dairy-free, or allergy guests',
    ],
    image: '/images/german-chocolate-cake.jpg',
    imageAlt: 'Homemade German Chocolate Cake',
    imageCaption: 'German Chocolate Cake — rich cocoa sponge & classic coconut-pecan topping',
    preselectItem: 'Custom Cake',
    ctaLabel: 'Inquire About a Custom Cake',
  },
  {
    id: 'scones-muffins-donuts',
    title: 'Scones, Muffins & Baked Donuts',
    subtitle: 'Morning & gathering favorites',
    description:
      'Small-batch breakfast pastries and bakery-style treats baked fresh for weekend brunches, office mornings, or cozy family tables—from bright Cranberry Orange Scones to hearty Oat Bran Muffins and savory or sweet Baked Donuts.',
    highlights: [
      'Sparkling-sugar Cranberry Orange Scones',
      'Hearty, warmly spiced Oat Bran Muffins',
      'Tender Baked Donuts (sweet or savory toppings)',
    ],
    image: '/images/cranberry-orange-scones.jpg',
    imageAlt: 'Freshly baked Cranberry Orange Scones',
    imageCaption: 'Cranberry Orange Scones — bright citrus zest & tart whole cranberries',
    gallery: [
      {
        src: '/images/cranberry-orange-scones.jpg',
        alt: 'Freshly baked Cranberry Orange Scones',
        caption: 'Cranberry Orange Scones',
      },
      {
        src: '/images/oat-bran-muffins.jpg',
        alt: 'Wholesome Oat Bran Muffins',
        caption: 'Oat Bran Muffins',
      },
      {
        src: '/images/baked-donuts.jpg',
        alt: 'Homemade Baked Donuts',
        caption: 'Baked Donuts',
      },
    ],
    preselectItem: 'Scones / Muffins / Donuts',
    ctaLabel: 'Inquire About Pastries & Donuts',
  },
  {
    id: 'bespoke-allergy',
    title: 'Bespoke & Gluten-Free / Allergy Requests',
    subtitle: 'Nostalgic favorites, recreated',
    description:
      'Missing a beloved holiday treat or family dessert because of celiac disease or a complex food allergy? Hannah re-engineers recipes from scratch—like gluten-free Hanukkah sufganiyot—so you never have to sit out a tradition.',
    highlights: [
      'Holiday specialties like Gluten-Free Sufganiyot',
      'Tailored single-ingredient & multi-allergen eliminations',
      'Keto, Paleo, Vegan & nostalgic family recipe recreations',
    ],
    image: '/images/sufganiyot-sans-gluten.jpg',
    imageAlt: 'Gluten-Free Sufganiyot jelly donuts',
    imageCaption: 'Gluten-Free Sufganiyot — tender, jam-filled & dusted in powdered sugar',
    preselectItem: 'Other / Custom Request',
    preselectDietary: 'Gluten-Free',
    ctaLabel: 'Inquire About a Bespoke Bake',
  },
]

export const FROM_HANNAHS_OVEN: {
  id: string
  src: string
  alt: string
  title: string
  note: string
}[] = [
  {
    id: 'oven-scones',
    src: '/images/cranberry-orange-scones.jpg',
    alt: 'Freshly baked Cranberry Orange Scones',
    title: 'Cranberry Orange Scones',
    note: 'Bright orange zest, tart cranberries & sparkling sugar',
  },
  {
    id: 'oven-donuts',
    src: '/images/baked-donuts.jpg',
    alt: 'Homemade Baked Donuts',
    title: 'Homemade Baked Donuts',
    note: 'Soft, oven-baked batches finished sweet or savory',
  },
  {
    id: 'oven-muffins',
    src: '/images/oat-bran-muffins.jpg',
    alt: 'Wholesome Oat Bran Muffins',
    title: 'Wholesome Oat Bran Muffins',
    note: 'Hearty, warmly spiced & customizable for dietary needs',
  },
]

export const ITEM_TYPE_OPTIONS: { value: ItemTypeOption; hint: string }[] = [
  { value: 'Challah', hint: 'Classic, Honey Za’atar, or custom braided loaves' },
  { value: 'Sandwich Bread', hint: 'Soft everyday loaves & GF sandwich bread' },
  { value: 'Custom Cake', hint: 'Birthdays, holidays & celebration cakes' },
  { value: 'Scones / Muffins / Donuts', hint: 'Breakfast batches & baked treats' },
  { value: 'Other / Custom Request', hint: 'Holiday treats, pies, cookies & nostalgic bakes' },
]

export const DIETARY_OPTIONS: DietaryOption[] = [
  'Standard / No Restrictions',
  'Gluten-Free',
  'Dairy-Free',
  'Vegan',
  'Keto',
  'Paleo',
  'Nut-Free',
  'Other',
]

export const ORDER_POLICIES: PolicyItem[] = [
  {
    id: 'made-to-order',
    title: 'Made Fresh to Order',
    summary: 'Nothing ever sits on a shelf—advance lead time required.',
    details:
      'Every loaf, cake, and batch of pastries is mixed, proofed, and baked specifically for your pickup date. Please reach out at least 3–5 days ahead for breads and pastries, and 1–2 weeks ahead for custom celebration cakes or specialty holiday orders.',
    icon: 'clock',
  },
  {
    id: 'custom-pricing',
    title: 'Custom Pricing per Request',
    summary: 'Transparent quotes tailored to your exact recipe.',
    details:
      'Because Hannah adapts ingredients, specialty flours, and portion sizes to your household’s exact needs, there is no one-size-fits-all price list or online cart. After you submit an inquiry, you’ll receive a personalized quote before anything is booked.',
    icon: 'sparkles',
  },
  {
    id: 'deposits-cancellations',
    title: 'Deposits & Cancellations',
    summary: 'Secures your baking slot & specialty ingredients.',
    details:
      'Large gatherings, celebration cakes, and specialty allergen orders require a deposit to confirm your date on the baking calendar and cover custom-ordered ingredients. Need to adjust plans? Please reach out as early as possible before baking prep begins.',
    icon: 'shield',
  },
  {
    id: 'pickup-logistics',
    title: 'Local Pickup in Mendota Heights',
    summary: '1627 Pamela Ln — Local pickup only (Closed Saturdays).',
    details:
      'As a registered Minnesota cottage home bakery, all orders are local porch/doorstep pickup in Mendota Heights—we do not offer delivery or shipping. Pickup windows run Sun–Thu (10 AM–10 PM) and Friday (10 AM–4 PM). We are closed Saturdays.',
    icon: 'mapPin',
  },
]
