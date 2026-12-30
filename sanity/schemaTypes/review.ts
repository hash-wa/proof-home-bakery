import { defineField, defineType } from 'sanity'

export const review = defineType({
  name: 'review',
  title: 'Customer Review',
  type: 'document',
  fields: [
    defineField({
      name: 'reviewerName',
      title: 'Customer Name',
      description: 'Name or first name + last initial (e.g. "Sarah M.").',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'itemOrdered',
      title: 'Item Ordered (Optional)',
      description:
        'What the customer ordered (e.g. "Gluten-Free Sufganiyot" or "Custom Birthday Cake"). Shows gently beside their name for authenticity.',
      type: 'string',
    }),
    defineField({
      name: 'source',
      title: 'Review Platform',
      description: 'Where the customer left this review.',
      type: 'string',
      options: {
        list: [
          { title: 'Google', value: 'Google' },
          { title: 'Facebook', value: 'Facebook' },
        ],
        layout: 'radio',
      },
      initialValue: 'Google',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Star Rating (1–5)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1).max(5).integer(),
    }),
    defineField({
      name: 'quote',
      title: 'Review Quote',
      description: 'Paste the customer’s review text here.',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'reviewerName',
      itemOrdered: 'itemOrdered',
      source: 'source',
      rating: 'rating',
    },
    prepare({ title, itemOrdered, source, rating }) {
      const stars = typeof rating === 'number' ? '★'.repeat(Math.min(5, Math.max(1, rating))) : ''
      const suffix = [source || 'Review', itemOrdered].filter(Boolean).join(' • ')
      return {
        title: title || 'Customer Review',
        subtitle: `${stars} • ${suffix}`,
      }
    },
  },
})
