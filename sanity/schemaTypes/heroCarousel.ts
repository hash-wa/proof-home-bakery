import { defineField, defineType } from 'sanity'

export const heroCarousel = defineType({
  name: 'heroCarousel',
  title: 'Hero Slideshow',
  type: 'document',
  fields: [
    defineField({
      name: 'slides',
      title: 'Homepage Slides',
      description:
        'Add 1 or more featured bake slides for the top homepage slideshow. Customers on phones can swipe smoothly between them.',
      type: 'array',
      validation: (Rule) => Rule.required().min(1).error('Please keep at least 1 hero slide.'),
      of: [
        {
          type: 'object',
          name: 'heroSlide',
          title: 'Hero Slide',
          fields: [
            defineField({
              name: 'image',
              title: 'Bake Photo',
              description:
                'Upload a bright square or horizontal photo. Tap the crop/hotspot button so the bake stays centered on mobile.',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Photo Description (Alt Text)',
                  description: 'Briefly describe what is in the photo for accessibility and Google.',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
              ],
            }),
            defineField({
              name: 'headline',
              title: 'Slide Headline',
              description: 'Short, warm main title shown beside the photo (5–9 words works best).',
              type: 'string',
              validation: (Rule) => Rule.required().max(90),
            }),
            defineField({
              name: 'subheadline',
              title: 'Slide Description',
              description: '1–2 welcoming sentences highlighting what makes this bake special.',
              type: 'string',
              validation: (Rule) => Rule.required().max(220),
            }),
            defineField({
              name: 'ctaLabel',
              title: 'Button Text',
              description: 'Text on the primary button that scrolls to your custom order form.',
              type: 'string',
              initialValue: 'Request a Custom Bake',
              validation: (Rule) => Rule.required().max(40),
            }),
          ],
          preview: {
            select: {
              title: 'headline',
              subtitle: 'ctaLabel',
              media: 'image',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Hero Slideshow',
        subtitle: 'Swipeable featured bakes at the top of the homepage',
      }
    },
  },
})
