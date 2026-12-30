import { defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings & Hours',
  type: 'document',
  fields: [
    defineField({
      name: 'topBannerEnabled',
      title: 'Show Top Announcement Bar',
      description:
        'Turn this on to display the top notice bar across the top of the website.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'topBannerText',
      title: 'Top Announcement Bar Message',
      description:
        'Short reminder shown at the very top of every visit (great for no walk-ins or holiday cutoff notices).',
      type: 'string',
      initialValue: 'By pre-order & scheduled pickup only — no walk-ins, please!',
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'allergenDisclaimerTitle',
      title: 'Allergy & Kitchen Notice Heading',
      description: 'Short bold heading shown above the order form and in the website footer.',
      type: 'string',
      initialValue: 'Allergy & Kitchen Notice',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'allergenDisclaimerBody',
      title: 'Allergy & Kitchen Notice Details',
      description:
        'Clearly explain that while Proof Home Bakery offers gluten-free and allergy-friendly bakes, it is a shared home kitchen and NOT an exclusively gluten-free or allergen-free kitchen.',
      type: 'text',
      rows: 4,
      initialValue:
        'While Proof Home Bakery proudly crafts gluten-free, dairy-free, vegan, and custom allergy-friendly bakes with strict cleaning protocols, all items are prepared in a shared home cottage kitchen that also processes wheat, dairy, eggs, soy, sesame, and tree nuts. We are NOT an exclusively gluten-free or allergen-free kitchen.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'cottageFoodNotice',
      title: 'Minnesota Cottage Food Law Notice',
      description:
        'Standard Minnesota Cottage Food Producer disclosure shown alongside the allergy notice and in the footer.',
      type: 'text',
      rows: 2,
      initialValue:
        'These products are homemade and not subject to state inspection. Prepared by a registered Minnesota Cottage Food Producer.',
    }),
    defineField({
      name: 'aboutHeading',
      title: 'About Hannah — Section Heading',
      description: 'Headline for Hannah’s story section on the homepage.',
      type: 'string',
      initialValue: 'Rooted in Weekly Family Challah Since Childhood',
    }),
    defineField({
      name: 'aboutBody',
      title: 'About Hannah — Story Bio',
      description: 'Tell neighbors about how Proof Home Bakery started and your passion for custom baking.',
      type: 'text',
      rows: 5,
      initialValue:
        'Hannah Hofrichter grew up braiding weekly challah beside her mom and grandmother. In 2016 she launched Proof Home Bakery in Mendota Heights after baking soft sandwich breads for her husband and neighbors—and soon grew through local word-of-mouth by fulfilling thoughtful dietary and allergy-friendly bakes that bring everyone back to the table.',
    }),
    defineField({
      name: 'bakerPortrait',
      title: 'Baker Portrait or Kitchen Photo (Optional)',
      description:
        'Upload a warm photo of Hannah or hands braiding dough to display beside your story. Leave blank to keep a clean editorial layout.',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Photo Description (Alt Text)',
          type: 'string',
          initialValue: 'Hannah Hofrichter of Proof Home Bakery in Mendota Heights, MN',
        }),
      ],
    }),
    defineField({
      name: 'seasonalBannerEnabled',
      title: 'Show Seasonal / Holiday Pre-Order Spotlight?',
      description:
        'Turn this ON during holiday seasons (Hanukkah, Rosh Hashanah, Thanksgiving, etc.) to highlight special pre-orders right under the hero.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'seasonalBadge',
      title: 'Seasonal Spotlight Badge',
      description: 'Short label like "Holiday Pre-Orders Open" or "Limited Seasonal Menu".',
      type: 'string',
      initialValue: 'Seasonal Pre-Orders Open',
    }),
    defineField({
      name: 'seasonalTitle',
      title: 'Seasonal Spotlight Heading',
      description: 'For example: "Hanukkah Gluten-Free Sufganiyot & Holiday Challah".',
      type: 'string',
      initialValue: 'Holiday & Seasonal Custom Pre-Orders',
    }),
    defineField({
      name: 'seasonalDescription',
      title: 'Seasonal Spotlight Description',
      type: 'text',
      rows: 2,
      initialValue:
        'Reserve your holiday loaves, celebration cakes, and allergy-adapted seasonal treats early—slots fill quickly each season.',
    }),
    defineField({
      name: 'seasonalCutoffNote',
      title: 'Seasonal Cutoff / Scheduling Note',
      type: 'string',
      initialValue: 'Limited weekly baking slots — reserve early for holiday pickups.',
    }),
    defineField({
      name: 'seasonalCtaLabel',
      title: 'Seasonal Spotlight Button Text',
      type: 'string',
      initialValue: 'Reserve a Seasonal Bake',
    }),
    defineField({
      name: 'pickupLocationLabel',
      title: 'Pickup Location Text',
      description:
        'Shown on the homepage, pickup card, and footer. Keep it general if you prefer sending your exact street address after confirming an order.',
      type: 'string',
      initialValue: 'Mendota Heights, MN (Exact address sent upon order confirmation)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Google Maps Link',
      description: 'Link to your Mendota Heights pickup area or Google Business listing.',
      type: 'url',
      initialValue: 'https://maps.google.com/?q=Mendota+Heights,+MN',
    }),
    defineField({
      name: 'googleReviewsUrl',
      title: 'Google Reviews Link',
      description: 'Direct link where customers can read or leave a Google review.',
      type: 'url',
      initialValue: 'https://www.google.com/search?q=Proof+Home+Bakery+Mendota+Heights+MN+reviews',
    }),
    defineField({
      name: 'facebookReviewsUrl',
      title: 'Facebook Page / Reviews Link',
      description: 'Link to Proof Home Bakery on Facebook so visitors can read reviews or message you.',
      type: 'url',
      initialValue: 'https://www.facebook.com/ProofHomeBakery/reviews',
    }),
    defineField({
      name: 'businessHours',
      title: 'Pickup & Inquiry Hours',
      description: 'Add each day range and hours (for example: "Sunday – Thursday" and "10:00 AM – 10:00 PM").',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'businessHourRow',
          title: 'Hours Row',
          fields: [
            defineField({
              name: 'day',
              title: 'Day(s)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hours',
              title: 'Hours (or "Closed")',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'day',
              subtitle: 'hours',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings & Hours',
        subtitle: 'Announcement bar, allergy & cottage notice, Hannah’s story, seasonal banner & hours',
      }
    },
  },
})
