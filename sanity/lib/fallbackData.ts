import type {
  BakeryPageContent,
  HeroSlideItem,
  MenuCategoryData,
  OrderFormConfigData,
  ReviewItem,
  SiteSettingsData,
} from './types'

export const BAKERY_STATIC_INFO = {
  name: 'Proof Home Bakery',
  owner: 'Hannah Hofrichter',
  established: 2016,
  logoUrl: '/images/proof-logo.png',
  facebookUrl: 'https://www.facebook.com/ProofHomeBakery',
  instagramUrl: 'https://www.instagram.com/ProofHomeBakery',
} as const

export const FALLBACK_SITE_SETTINGS: SiteSettingsData = {
  topBannerEnabled: true,
  topBannerText: 'By pre-order & scheduled pickup only — no walk-ins, please!',
  allergenDisclaimerTitle: 'Allergy & Kitchen Notice',
  allergenDisclaimerBody:
    'While Proof Home Bakery proudly crafts gluten-free, dairy-free, vegan, keto, paleo, and custom allergy-friendly bakes using careful cleaning and separation practices, all orders are baked in a shared cottage home kitchen that also handles wheat, dairy, eggs, soy, sesame, and tree nuts. We are NOT an exclusively gluten-free or allergen-free kitchen.',
  cottageFoodNotice:
    'These products are homemade and not subject to state inspection. Prepared by a registered Minnesota Cottage Food Producer.',
  aboutHeading: 'Rooted in Weekly Family Challah Since Childhood',
  aboutBody:
    'Hannah Hofrichter grew up braiding weekly challah beside her mom and grandmother. In 2016 she launched Proof Home Bakery in Mendota Heights after baking soft sandwich breads for her husband and neighbors—and soon grew through local word-of-mouth by fulfilling thoughtful dietary and allergy-friendly bakes that bring everyone back to the table.',
  seasonalBannerEnabled: false,
  seasonalBadge: 'Seasonal Pre-Orders Open',
  seasonalTitle: 'Holiday & Seasonal Custom Pre-Orders',
  seasonalDescription:
    'Reserve your holiday loaves, celebration cakes, and allergy-adapted seasonal treats early—slots fill quickly each season.',
  seasonalCutoffNote: 'Limited weekly baking slots — reserve early for holiday pickups.',
  seasonalCtaLabel: 'Reserve a Seasonal Bake',
  pickupLocationLabel: 'Mendota Heights, MN (Exact address sent upon order confirmation)',
  googleMapsUrl: 'https://maps.google.com/?q=Mendota+Heights,+MN',
  googleReviewsUrl:
    'https://www.google.com/search?q=Proof+Home+Bakery+Mendota+Heights+MN+reviews',
  facebookReviewsUrl: 'https://www.facebook.com/ProofHomeBakery/reviews',
  businessHours: [
    { day: 'Sunday – Thursday', hours: '10:00 AM – 10:00 PM' },
    { day: 'Friday', hours: '10:00 AM – 4:00 PM' },
    { day: 'Saturday', hours: 'Closed' },
  ],
}

export const FALLBACK_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-challah',
    imageUrl: '/images/honey-zaatar-chellah.jpg',
    alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
    headline: 'Simple ingredients. Thoughtfully baked to order.',
    subheadline:
      'Traditional family-recipe braided challah, soft sandwich loaves, custom celebration cakes, and allergy-adapted bakes crafted by Hannah Hofrichter in Mendota Heights.',
    ctaLabel: 'Request a Custom Bake',
  },
  {
    id: 'slide-cake',
    imageUrl: '/images/german-chocolate-cake.jpg',
    alt: 'Homemade German Chocolate Cake',
    headline: 'Celebration cakes baked from scratch for your table.',
    subheadline:
      'Rich scratch cocoa layers, toasted coconut-pecan frosting, and custom birthday or holiday cakes tailored to your household’s flavors and dietary needs.',
    ctaLabel: 'Inquire About a Cake',
  },
  {
    id: 'slide-sufganiyot',
    imageUrl: '/images/sufganiyot-sans-gluten.jpg',
    alt: 'Gluten-Free Sufganiyot jelly donuts',
    headline: 'Allergy-friendly classics without sacrificing joy.',
    subheadline:
      'From pillow-soft Gluten-Free Sufganiyot to dairy-free, vegan, keto, and single-ingredient eliminations—every recipe is adapted carefully to order.',
    ctaLabel: 'Request an Allergy-Safe Bake',
  },
]

export const FALLBACK_MENU_CATEGORIES: MenuCategoryData[] = [
  {
    id: 'cat-challah-breads',
    title: 'Artisan Breads & Challah',
    slug: 'artisan-breads-challah',
    displayOrder: 1,
    shortDescription:
      'Rooted in Hannah’s 3-generation family challah tradition—golden hand-braided loaves, savory & sweet flavor twists like Honey Za’atar, soft everyday sandwich bread, and gluten-free loaves.',
    dietaryTags: ['GF Option', 'Dairy-Free Option', 'Vegan Option'],
    images: [
      {
        id: 'img-challah-1',
        imageUrl: '/images/honey-zaatar-chellah.jpg',
        alt: "Honey Za'atar Braided Challah by Proof Home Bakery",
        caption: 'Honey Za’atar Braided Challah — glazed golden, herb-dusted & hand-braided',
      },
      {
        id: 'img-challah-2',
        imageUrl: '/images/baked-donuts.jpg',
        alt: 'Homemade Baked Donuts',
        caption: 'Everything-seeded oven-baked rings made fresh alongside weekly bread batches',
      },
    ],
    featuredItems: [
      {
        name: 'Traditional Family-Recipe Challah',
        id: 'feat-challah-classic',
        description:
          'Pillowy, golden-braided classic challah crafted from Hannah’s mom and grandmother’s weekly recipe.',
        priceNote: 'Custom quoted per loaf',
      },
      {
        name: 'Honey Za’atar Challah',
        id: 'feat-challah-zaatar',
        description:
          'Hand-braided challah glazed with wildflower honey and dusted with aromatic za’atar and flaky salt.',
        priceNote: 'Custom quoted per loaf',
      },
      {
        name: 'Homemade Sandwich & GF Loaves',
        id: 'feat-sandwich-loaf',
        description:
          'Soft scratch-baked everyday sandwich loaves—available traditional or thoughtfully adapted gluten-free.',
        priceNote: 'Custom quoted by flour & size',
      },
    ],
  },
  {
    id: 'cat-celebration-cakes',
    title: 'Custom Celebration Cakes',
    slug: 'custom-celebration-cakes',
    displayOrder: 2,
    shortDescription:
      'Scratch-made layer cakes like rich German Chocolate Cake—crafted for birthdays, anniversaries, holidays, and allergy-conscious gatherings so every guest enjoys a slice.',
    dietaryTags: ['GF Option', 'Dairy-Free Option', 'Nut-Free Option'],
    images: [
      {
        id: 'img-cake-1',
        imageUrl: '/images/german-chocolate-cake.jpg',
        alt: 'Homemade German Chocolate Cake',
        caption: 'German Chocolate Cake — dark cocoa sponge with homemade coconut-pecan topping',
      },
    ],
    featuredItems: [
      {
        id: 'feat-german-choc',
        name: 'German Chocolate Cake',
        description:
          'Moist scratch chocolate layers finished with rich toasted coconut-pecan frosting and dark cocoa piping.',
        priceNote: 'Custom quoted by size & tiers',
      },
      {
        id: 'feat-birthday-cake',
        name: 'Custom Birthday & Holiday Layer Cakes',
        description:
          'Choose your favorite cake flavor, filling, frosting, and dietary adaptation for a personalized centerpiece.',
        priceNote: 'Custom quoted • 1–2 weeks notice',
      },
    ],
  },
  {
    id: 'cat-scones-muffins-donuts',
    title: 'Scones, Muffins & Baked Donuts',
    slug: 'scones-muffins-baked-donuts',
    displayOrder: 3,
    shortDescription:
      'Warm small-batch breakfast pastries and cozy weekend favorites baked fresh for family brunches, office mornings, and neighborhood gatherings.',
    dietaryTags: ['GF Option', 'Dairy-Free Option', 'Keto Option'],
    images: [
      {
        id: 'img-pastry-1',
        imageUrl: '/images/cranberry-orange-scones.jpg',
        alt: 'Freshly baked Cranberry Orange Scones',
        caption: 'Cranberry Orange Scones — bright orange zest, tart cranberries & coarse sugar',
      },
      {
        id: 'img-pastry-2',
        imageUrl: '/images/oat-bran-muffins.jpg',
        alt: 'Wholesome Oat Bran Muffins',
        caption: 'Wholesome Oat Bran Muffins — warmly spiced neighborhood favorite',
      },
      {
        id: 'img-pastry-3',
        imageUrl: '/images/baked-donuts.jpg',
        alt: 'Homemade Baked Donuts',
        caption: 'Homemade Baked Donuts — oven-baked sweet glazes or seeded savory finishes',
      },
    ],
    featuredItems: [
      {
        id: 'feat-scones',
        name: 'Cranberry Orange Scones',
        description:
          'Flaky, tender scones packed with whole cranberries, fresh orange zest, and sparkling sugar.',
        priceNote: 'By the half-dozen or dozen',
      },
      {
        id: 'feat-muffins',
        name: 'Wholesome Oat Bran Muffins',
        description:
          'Hearty toasted oat bran muffins gently spiced and easily customized dairy- or gluten-free.',
        priceNote: 'By the half-dozen or dozen',
      },
      {
        id: 'feat-donuts',
        name: 'Homemade Baked Donuts',
        description:
          'Soft oven-baked rings available with sweet vanilla/chocolate glazes or savory everything seasoning.',
        priceNote: 'By the dozen • Custom quoted',
      },
    ],
  },
  {
    id: 'cat-gf-allergy',
    title: 'Gluten-Free & Allergy Specialties',
    slug: 'gluten-free-allergy-specialties',
    displayOrder: 4,
    shortDescription:
      'Missing a nostalgic holiday classic or favorite family dessert due to celiac disease or food allergies? Hannah re-engineers recipes from scratch—like Gluten-Free Sufganiyot—to fit your exact ingredient list.',
    dietaryTags: ['Gluten-Free', 'Dairy-Free Option', 'Vegan Option', 'Paleo / Keto'],
    images: [
      {
        id: 'img-gf-1',
        imageUrl: '/images/sufganiyot-sans-gluten.jpg',
        alt: 'Gluten-Free Sufganiyot jelly donuts',
        caption: 'Gluten-Free Sufganiyot — light, jam-filled & dusted in powdered sugar',
      },
      {
        id: 'img-gf-2',
        imageUrl: '/images/oat-bran-muffins.jpg',
        alt: 'Wholesome Oat Bran Muffins',
        caption: 'Allergy-adapted breakfast muffins tailored to single-ingredient eliminations',
      },
    ],
    featuredItems: [
      {
        id: 'feat-sufganiyot',
        name: 'Gluten-Free Sufganiyot (Jelly Donuts)',
        description:
          'Hanukkah favorites crafted with custom gluten-free flour blends for tender lift and melt-in-your-mouth crumb.',
        priceNote: 'Seasonal & custom quoted',
      },
      {
        id: 'feat-custom-allergy',
        name: 'Single-Ingredient & Multi-Allergen Recreations',
        description:
          'Egg-free, soy-free, nut-free, sesame-free, keto, or paleo—share what you miss and Hannah will build a quote.',
        priceNote: 'Custom quoted per recipe',
      },
    ],
  },
]

export const FALLBACK_ORDER_FORM_CONFIG: OrderFormConfigData = {
  acceptingOrders: true,
  pausedNoticeText:
    'Proof Home Bakery is currently booked up and temporarily paused for new custom bake requests. Please check back soon or follow Facebook & Instagram for reopening announcements!',
  minLeadDays: 3,
  blockedDates: [],
  depositPolicyText:
    'Every order is baked fresh from scratch and custom-quoted based on your ingredients and dietary adaptations. Please allow at least 3 days notice for breads/pastries and 1–2 weeks for celebration cakes. Large or specialty allergen orders require a deposit to reserve your baking date.',
  categoryOptions: [
    'Artisan Breads & Challah',
    'Custom Celebration Cakes',
    'Scones, Muffins & Baked Donuts',
    'Gluten-Free & Allergy Specialties',
    'Other / Custom Holiday Request',
  ],
  dietaryCheckboxOptions: [
    'Gluten-Free',
    'Dairy-Free',
    'Vegan',
    'Keto',
    'Paleo',
    'Nut-Free',
    'Egg-Free',
  ],
  customNotePlaceholder:
    'Tell Hannah about flavors you love (e.g., Honey Za’atar challah, German Chocolate cake, cranberry orange scones), the occasion, specific ingredient eliminations, or nostalgic favorites you’d love recreated...',
}

export const FALLBACK_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    reviewerName: 'Rachel M.',
    itemOrdered: 'Gluten-Free Sufganiyot',
    source: 'Google',
    rating: 5,
    quote:
      'Hannah made gluten-free sufganiyot for our family gathering and nobody could tell they were gluten-free. Warm, pillowy, and gone in ten minutes!',
  },
  {
    id: 'rev-2',
    reviewerName: 'David K.',
    itemOrdered: 'Honey Za’atar Challah',
    source: 'Facebook',
    rating: 5,
    quote:
      'The Honey Za’atar Challah is now our Friday tradition. Knowing it was braided and baked fresh right here in Mendota Heights makes every loaf feel special.',
  },
  {
    id: 'rev-3',
    reviewerName: 'Lauren S.',
    itemOrdered: 'Dairy-Free German Chocolate Cake',
    source: 'Google',
    rating: 5,
    quote:
      'Ordered a custom dairy-free German Chocolate Cake for my mom’s birthday. Thoughtful communication from first message to pickup, and the cake tasted incredible.',
  },
]

export const FALLBACK_BAKERY_CONTENT: BakeryPageContent = {
  siteSettings: FALLBACK_SITE_SETTINGS,
  heroSlides: FALLBACK_HERO_SLIDES,
  menuCategories: FALLBACK_MENU_CATEGORIES,
  orderFormConfig: FALLBACK_ORDER_FORM_CONFIG,
  reviews: FALLBACK_REVIEWS,
  usingFallbackData: true,
}

export const HOW_IT_WORKS_STEPS = [
  {
    number: '1',
    title: 'Share Your Craving & Needs',
    description:
      'Choose a category, check any allergy or dietary adaptations, and pick your desired pickup date.',
  },
  {
    number: '2',
    title: 'Receive a Custom Quote',
    description:
      'Hannah reviews every request personally and replies via text, email, or Facebook with pricing and deposit details.',
  },
  {
    number: '3',
    title: 'Scheduled Local Pickup',
    description:
      'Your order is baked fresh from scratch for your confirmed pickup time in Mendota Heights—never sitting on a shelf.',
  },
] as const
