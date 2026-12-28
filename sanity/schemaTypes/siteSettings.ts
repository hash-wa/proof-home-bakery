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
        'Turn this on to display the persistent top notice bar across the top of the website.',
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
        subtitle: 'Announcement bar, allergy notice, pickup location, links & hours',
      }
    },
  },
})
