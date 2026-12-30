import { defineField, defineType } from 'sanity'

export const orderFormConfig = defineType({
  name: 'orderFormConfig',
  title: 'Order Form & Policies',
  type: 'document',
  fields: [
    defineField({
      name: 'acceptingOrders',
      title: 'Currently Accepting Custom Orders?',
      description:
        'Turn this OFF when you are booked up or on vacation. The form will pause gracefully and display your paused notice below.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'pausedNoticeText',
      title: 'Orders Paused Message',
      description:
        'Shown to visitors when "Currently Accepting Custom Orders" is switched OFF (for example, let them know when your calendar reopens).',
      type: 'text',
      rows: 3,
      initialValue:
        'Proof Home Bakery is currently booked up and temporarily paused for new custom bake requests. Please check back soon or follow Facebook & Instagram for reopening dates!',
    }),
    defineField({
      name: 'minLeadDays',
      title: 'Minimum Notice Required (Days)',
      description:
        'Minimum number of days ahead a customer must choose for pickup (for example, 3 means the earliest selectable date is 3 days from today).',
      type: 'number',
      initialValue: 3,
      validation: (Rule) => Rule.required().integer().min(1).max(30),
    }),
    defineField({
      name: 'blockedDates',
      title: 'Booked / Unavailable Pickup Dates',
      description:
        'Add specific dates you are booked up, on vacation, or closed for holidays. Customers will see a friendly note if they pick one of these dates (Saturdays are already blocked automatically).',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'blockedDateItem',
          title: 'Unavailable Date',
          fields: [
            defineField({
              name: 'date',
              title: 'Date',
              type: 'date',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'reason',
              title: 'Short Reason (Optional)',
              description: 'For example: "Fully booked" or "Holiday closure".',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'date',
              subtitle: 'reason',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'depositPolicyText',
      title: 'Pickup & Deposit Policy',
      description:
        'Displayed right beside the inquiry form so customers understand custom quotes, deposits, and lead times before submitting.',
      type: 'text',
      rows: 4,
      initialValue:
        'Every order is baked fresh from scratch and custom-quoted based on your exact ingredients and dietary adaptations. Please allow at least 3 days notice for breads/pastries and 1–2 weeks for celebration cakes. Large or specialty allergen orders require a deposit to confirm your pickup date.',
    }),
    defineField({
      name: 'categoryOptions',
      title: '"What would you like to order?" Dropdown Options',
      description: 'Each entry becomes an option inside the custom order inquiry form dropdown.',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        'Artisan Breads & Challah',
        'Custom Celebration Cakes',
        'Scones, Muffins & Baked Donuts',
        'Gluten-Free & Allergy Specialties',
        'Other / Custom Holiday Request',
      ],
    }),
    defineField({
      name: 'dietaryCheckboxOptions',
      title: 'Allergy & Dietary Checkbox Options',
      description: 'Each entry appears as a clickable allergy/dietary checkbox on the form.',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        'Gluten-Free',
        'Dairy-Free',
        'Vegan',
        'Keto',
        'Paleo',
        'Nut-Free',
        'Egg-Free',
      ],
    }),
    defineField({
      name: 'customNotePlaceholder',
      title: 'Flavor & Notes Box Placeholder',
      description: 'Helpful example prompt shown inside the Flavor & Design Notes box.',
      type: 'string',
      initialValue:
        'Tell Hannah about flavors you love (e.g. Honey Za’atar challah, German Chocolate cake), the occasion, specific ingredient eliminations, or nostalgic favorites you’d love recreated...',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Custom Order Form & Policies',
        subtitle: 'Open/paused toggle, lead time, blocked dates, dropdown items & allergy checkboxes',
      }
    },
  },
})
