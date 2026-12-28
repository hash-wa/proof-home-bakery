import { defineField, defineType } from 'sanity'

export const menuCategory = defineType({
  name: 'menuCategory',
  title: 'Menu Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Name',
      description: 'For example: "Artisan Breads & Challah" or "Custom Celebration Cakes".',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      description: 'Tap "Generate" to automatically create a clean ID from the Category Name.',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      description: 'Lower numbers appear first on the menu (1, 2, 3, 4...).',
      type: 'number',
      initialValue: 1,
      validation: (Rule) => Rule.required().integer().min(1),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      description: '2–3 friendly sentences summarizing this category and how it can be customized.',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dietaryTags',
      title: 'Dietary & Allergy Badges',
      description:
        'Add short labels like "GF Option", "Dairy-Free Option", "Vegan Option", or "Keto Option".',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'images',
      title: 'Category Photo Gallery',
      description:
        'Upload one or multiple photos! The first photo is the cover card; clicking the category opens all photos here in a gallery.',
      type: 'array',
      validation: (Rule) => Rule.required().min(1).error('Upload at least 1 photo for this category.'),
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Photo Description (Alt Text)',
              description: 'Describe the bake shown (for example: "Honey Za’atar Braided Challah").',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Optional Caption',
              description: 'Short note shown beneath this photo inside the category gallery.',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'featuredItems',
      title: 'Featured Bakes & Example Items',
      description:
        'List popular bakes inside this category so customers see ideas and general pricing notes.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'featuredBakeItem',
          title: 'Featured Bake',
          fields: [
            defineField({
              name: 'name',
              title: 'Item Name',
              description: 'For example: "Honey Za’atar Challah" or "German Chocolate Cake".',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Item Description',
              description: 'Short tasty description of flavors, fillings, or texture.',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'priceNote',
              title: 'Pricing Note (Optional)',
              description:
                'For example: "Custom quoted per loaf" or "Starting around $14 / custom quoted".',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'priceNote',
            },
          },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: 'Menu Order (1 to 99)',
      name: 'displayOrderAsc',
      by: [{ field: 'displayOrder', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      order: 'displayOrder',
      media: 'images.0',
    },
    prepare({ title, order, media }) {
      return {
        title: title || 'Untitled Category',
        subtitle: typeof order === 'number' ? `Display Order: #${order}` : 'No order set',
        media,
      }
    },
  },
})
