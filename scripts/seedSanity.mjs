import fs from 'node:fs'
import path from 'node:path'
import { createClient } from 'next-sanity'

// Load .env.local if present without adding extra runtime dependencies
function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), '.env.local')
  if (!fs.existsSync(envPath)) return
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '')
    if (key && !(key in process.env)) {
      process.env[key] = val
    }
  }
}

loadEnvLocal()

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim()
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN?.trim()

if (!projectId) {
  console.error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local')
  process.exit(1)
}

if (!token) {
  console.error(
    [
      'Missing SANITY_API_WRITE_TOKEN in .env.local.',
      'To seed Sanity Studio with your bakery photos and starter content:',
      `  1. Open https://www.sanity.io/manage/project/${projectId}/api#tokens`,
      '  2. Create a temporary API token with "Editor" permissions.',
      '  3. Add SANITY_API_WRITE_TOKEN=sk... to .env.local',
      '  4. Run: npm run seed:sanity',
      '  5. Delete the temporary token once seeding finishes.',
    ].join('\n'),
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2025-01-01',
  token,
  useCdn: false,
})

const uploadedCache = new Map()

async function uploadLocalImage(filename) {
  if (uploadedCache.has(filename)) return uploadedCache.get(filename)
  const filePath = path.resolve(process.cwd(), 'public', 'images', filename)
  if (!fs.existsSync(filePath)) {
    throw new Error(`Image file not found: ${filePath}`)
  }
  console.log(`Uploading public/images/${filename} to Sanity CDN...`)
  const stream = fs.createReadStream(filePath)
  const asset = await client.assets.upload('image', stream, { filename })
  uploadedCache.set(filename, asset._id)
  return asset._id
}

function imageRef(assetId, alt, caption) {
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: assetId },
    alt,
    ...(caption ? { caption } : {}),
  }
}

async function run() {
  console.log(`Seeding Sanity project "${projectId}" (dataset: "${dataset}")...`)

  const [challahId, cakeId, sufganiyotId, sconesId, muffinsId, donutsId] = await Promise.all([
    uploadLocalImage('honey-zaatar-chellah.jpg'),
    uploadLocalImage('german-chocolate-cake.jpg'),
    uploadLocalImage('sufganiyot-sans-gluten.jpg'),
    uploadLocalImage('cranberry-orange-scones.jpg'),
    uploadLocalImage('oat-bran-muffins.jpg'),
    uploadLocalImage('baked-donuts.jpg'),
  ])

  const tx = client.transaction()

  // 1. Site Settings Singleton
  tx.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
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
      { _key: 'sun-thu', day: 'Sunday – Thursday', hours: '10:00 AM – 10:00 PM' },
      { _key: 'fri', day: 'Friday', hours: '10:00 AM – 4:00 PM' },
      { _key: 'sat', day: 'Saturday', hours: 'Closed' },
    ],
  })

  // 2. Hero Carousel Singleton
  tx.createOrReplace({
    _id: 'heroCarousel',
    _type: 'heroCarousel',
    slides: [
      {
        _key: 'slide-challah',
        image: imageRef(challahId, "Honey Za'atar Braided Challah by Proof Home Bakery"),
        headline: 'Simple ingredients. Thoughtfully baked to order.',
        subheadline:
          'Traditional family-recipe braided challah, soft sandwich loaves, custom celebration cakes, and allergy-adapted bakes crafted by Hannah Hofrichter in Mendota Heights.',
        ctaLabel: 'Request a Custom Bake',
      },
      {
        _key: 'slide-cake',
        image: imageRef(cakeId, 'Homemade German Chocolate Cake'),
        headline: 'Celebration cakes baked from scratch for your table.',
        subheadline:
          'Rich scratch cocoa layers, toasted coconut-pecan frosting, and custom birthday or holiday cakes tailored to your household’s flavors and dietary needs.',
        ctaLabel: 'Inquire About a Cake',
      },
      {
        _key: 'slide-sufganiyot',
        image: imageRef(sufganiyotId, 'Gluten-Free Sufganiyot jelly donuts'),
        headline: 'Allergy-friendly classics without sacrificing joy.',
        subheadline:
          'From pillow-soft Gluten-Free Sufganiyot to dairy-free, vegan, keto, and single-ingredient eliminations—every recipe is adapted carefully to order.',
        ctaLabel: 'Request an Allergy-Safe Bake',
      },
    ],
  })

  // 3. Order Form Config Singleton
  tx.createOrReplace({
    _id: 'orderFormConfig',
    _type: 'orderFormConfig',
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
  })

  // 4. Menu Categories (4 Documents)
  const categories = [
    {
      _id: 'menuCategory-challah',
      _type: 'menuCategory',
      title: 'Artisan Breads & Challah',
      slug: { _type: 'slug', current: 'artisan-breads-challah' },
      displayOrder: 1,
      shortDescription:
        'Rooted in Hannah’s 3-generation family challah tradition—golden hand-braided loaves, savory & sweet flavor twists like Honey Za’atar, soft everyday sandwich bread, and gluten-free loaves.',
      dietaryTags: ['GF Option', 'Dairy-Free Option', 'Vegan Option'],
      images: [
        {
          _key: 'challah-1',
          ...imageRef(
            challahId,
            "Honey Za'atar Braided Challah by Proof Home Bakery",
            'Honey Za’atar Braided Challah — glazed golden, herb-dusted & hand-braided',
          ),
        },
        {
          _key: 'challah-2',
          ...imageRef(
            donutsId,
            'Homemade Baked Donuts',
            'Everything-seeded oven-baked rings made fresh alongside weekly bread batches',
          ),
        },
      ],
      featuredItems: [
        {
          _key: 'f-challah-1',
          name: 'Traditional Family-Recipe Challah',
          description:
            'Pillowy, golden-braided classic challah crafted from Hannah’s mom and grandmother’s weekly recipe.',
          priceNote: 'Custom quoted per loaf',
        },
        {
          _key: 'f-challah-2',
          name: 'Honey Za’atar Challah',
          description:
            'Hand-braided challah glazed with wildflower honey and dusted with aromatic za’atar and flaky salt.',
          priceNote: 'Custom quoted per loaf',
        },
        {
          _key: 'f-challah-3',
          name: 'Homemade Sandwich & GF Loaves',
          description:
            'Soft scratch-baked everyday sandwich loaves—available traditional or thoughtfully adapted gluten-free.',
          priceNote: 'Custom quoted by flour & size',
        },
      ],
    },
    {
      _id: 'menuCategory-cakes',
      _type: 'menuCategory',
      title: 'Custom Celebration Cakes',
      slug: { _type: 'slug', current: 'custom-celebration-cakes' },
      displayOrder: 2,
      shortDescription:
        'Scratch-made layer cakes like rich German Chocolate Cake—crafted for birthdays, anniversaries, holidays, and allergy-conscious gatherings so every guest enjoys a slice.',
      dietaryTags: ['GF Option', 'Dairy-Free Option', 'Nut-Free Option'],
      images: [
        {
          _key: 'cake-1',
          ...imageRef(
            cakeId,
            'Homemade German Chocolate Cake',
            'German Chocolate Cake — dark cocoa sponge with homemade coconut-pecan topping',
          ),
        },
      ],
      featuredItems: [
        {
          _key: 'f-cake-1',
          name: 'German Chocolate Cake',
          description:
            'Moist scratch chocolate layers finished with rich toasted coconut-pecan frosting and dark cocoa piping.',
          priceNote: 'Custom quoted by size & tiers',
        },
        {
          _key: 'f-cake-2',
          name: 'Custom Birthday & Holiday Layer Cakes',
          description:
            'Choose your favorite cake flavor, filling, frosting, and dietary adaptation for a personalized centerpiece.',
          priceNote: 'Custom quoted • 1–2 weeks notice',
        },
      ],
    },
    {
      _id: 'menuCategory-pastries',
      _type: 'menuCategory',
      title: 'Scones, Muffins & Baked Donuts',
      slug: { _type: 'slug', current: 'scones-muffins-baked-donuts' },
      displayOrder: 3,
      shortDescription:
        'Warm small-batch breakfast pastries and cozy weekend favorites baked fresh for family brunches, office mornings, and neighborhood gatherings.',
      dietaryTags: ['GF Option', 'Dairy-Free Option', 'Keto Option'],
      images: [
        {
          _key: 'pastry-1',
          ...imageRef(
            sconesId,
            'Freshly baked Cranberry Orange Scones',
            'Cranberry Orange Scones — bright orange zest, tart cranberries & coarse sugar',
          ),
        },
        {
          _key: 'pastry-2',
          ...imageRef(
            muffinsId,
            'Wholesome Oat Bran Muffins',
            'Wholesome Oat Bran Muffins — warmly spiced neighborhood favorite',
          ),
        },
        {
          _key: 'pastry-3',
          ...imageRef(
            donutsId,
            'Homemade Baked Donuts',
            'Homemade Baked Donuts — oven-baked sweet glazes or seeded savory finishes',
          ),
        },
      ],
      featuredItems: [
        {
          _key: 'f-pastry-1',
          name: 'Cranberry Orange Scones',
          description:
            'Flaky, tender scones packed with whole cranberries, fresh orange zest, and sparkling sugar.',
          priceNote: 'By the half-dozen or dozen',
        },
        {
          _key: 'f-pastry-2',
          name: 'Wholesome Oat Bran Muffins',
          description:
            'Hearty toasted oat bran muffins gently spiced and easily customized dairy- or gluten-free.',
          priceNote: 'By the half-dozen or dozen',
        },
        {
          _key: 'f-pastry-3',
          name: 'Homemade Baked Donuts',
          description:
            'Soft oven-baked rings available with sweet vanilla/chocolate glazes or savory everything seasoning.',
          priceNote: 'By the dozen • Custom quoted',
        },
      ],
    },
    {
      _id: 'menuCategory-allergy',
      _type: 'menuCategory',
      title: 'Gluten-Free & Allergy Specialties',
      slug: { _type: 'slug', current: 'gluten-free-allergy-specialties' },
      displayOrder: 4,
      shortDescription:
        'Missing a nostalgic holiday classic or favorite family dessert due to celiac disease or food allergies? Hannah re-engineers recipes from scratch—like Gluten-Free Sufganiyot—to fit your exact ingredient list.',
      dietaryTags: ['Gluten-Free', 'Dairy-Free Option', 'Vegan Option', 'Paleo / Keto'],
      images: [
        {
          _key: 'gf-1',
          ...imageRef(
            sufganiyotId,
            'Gluten-Free Sufganiyot jelly donuts',
            'Gluten-Free Sufganiyot — light, jam-filled & dusted in powdered sugar',
          ),
        },
        {
          _key: 'gf-2',
          ...imageRef(
            muffinsId,
            'Wholesome Oat Bran Muffins',
            'Allergy-adapted breakfast muffins tailored to single-ingredient eliminations',
          ),
        },
      ],
      featuredItems: [
        {
          _key: 'f-gf-1',
          name: 'Gluten-Free Sufganiyot (Jelly Donuts)',
          description:
            'Hanukkah favorites crafted with custom gluten-free flour blends for tender lift and melt-in-your-mouth crumb.',
          priceNote: 'Seasonal & custom quoted',
        },
        {
          _key: 'f-gf-2',
          name: 'Single-Ingredient & Multi-Allergen Recreations',
          description:
            'Egg-free, soy-free, nut-free, sesame-free, keto, or paleo—share what you miss and Hannah will build a quote.',
          priceNote: 'Custom quoted per recipe',
        },
      ],
    },
  ]

  for (const cat of categories) {
    tx.createOrReplace(cat)
  }

  // 5. Starter Reviews (3 Documents)
  const reviews = [
    {
      _id: 'review-rachel-m',
      _type: 'review',
      reviewerName: 'Rachel M.',
      itemOrdered: 'Gluten-Free Sufganiyot',
      source: 'Google',
      rating: 5,
      quote:
        'Hannah made gluten-free sufganiyot for our family gathering and nobody could tell they were gluten-free. Warm, pillowy, and gone in ten minutes!',
    },
    {
      _id: 'review-david-k',
      _type: 'review',
      reviewerName: 'David K.',
      itemOrdered: 'Honey Za’atar Challah',
      source: 'Facebook',
      rating: 5,
      quote:
        'The Honey Za’atar Challah is now our Friday tradition. Knowing it was braided and baked fresh right here in Mendota Heights makes every loaf feel special.',
    },
    {
      _id: 'review-lauren-s',
      _type: 'review',
      reviewerName: 'Lauren S.',
      itemOrdered: 'Dairy-Free German Chocolate Cake',
      source: 'Google',
      rating: 5,
      quote:
        'Ordered a custom dairy-free German Chocolate Cake for my mom’s birthday. Thoughtful communication from first message to pickup, and the cake tasted incredible.',
    },
  ]

  for (const rev of reviews) {
    tx.createOrReplace(rev)
  }

  await tx.commit()
  console.log('Done! Seeded Site Settings, Hero Slideshow, Order Form Config, 4 Menu Categories, and 3 Reviews into Sanity.')
}

run().catch((err) => {
  console.error('Sanity seed failed:', err)
  process.exit(1)
})
