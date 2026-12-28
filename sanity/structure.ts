import type { StructureResolver } from 'sanity/structure'

const EXPLICIT_TYPE_IDS = new Set([
  'siteSettings',
  'heroCarousel',
  'orderFormConfig',
  'menuCategory',
  'review',
])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Proof Home Bakery CMS')
    .items([
      S.listItem()
        .title('Site Settings & Hours')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.listItem()
        .title('Hero Slideshow')
        .id('heroCarousel')
        .child(S.document().schemaType('heroCarousel').documentId('heroCarousel')),
      S.listItem()
        .title('Order Form & Policies')
        .id('orderFormConfig')
        .child(S.document().schemaType('orderFormConfig').documentId('orderFormConfig')),
      S.divider(),
      S.documentTypeListItem('menuCategory').title('Menu Categories'),
      S.documentTypeListItem('review').title('Customer Reviews'),
      ...S.documentTypeListItems().filter(
        (listItem) => !EXPLICIT_TYPE_IDS.has(listItem.getId() ?? ''),
      ),
    ])
