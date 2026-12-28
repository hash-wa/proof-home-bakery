import type { SchemaTypeDefinition } from 'sanity'
import { heroCarousel } from './heroCarousel'
import { menuCategory } from './menuCategory'
import { orderFormConfig } from './orderFormConfig'
import { review } from './review'
import { siteSettings } from './siteSettings'

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  heroCarousel,
  menuCategory,
  orderFormConfig,
  review,
]
