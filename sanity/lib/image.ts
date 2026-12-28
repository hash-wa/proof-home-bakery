import {
  createImageUrlBuilder,
  isImageWithAsset,
  type SanityImageLike,
  type SanityImageSource,
} from '@sanity/image-url'
import { dataset, isSanityConfigured, projectId } from '../env'

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null

export function urlFor(source: SanityImageSource) {
  if (!builder) {
    throw new Error('Sanity image URL builder requires NEXT_PUBLIC_SANITY_PROJECT_ID to be set.')
  }
  return builder.image(source)
}

export function resolveSanityImageUrl(
  source: SanityImageLike | null | undefined,
  fallbackUrl: string,
  width = 1200,
): string {
  if (!source) return fallbackUrl

  if (builder && isImageWithAsset(source)) {
    return builder.image(source).width(width).fit('max').auto('format').quality(85).url()
  }

  // Fallback if GROQ dereferenced asset->url directly
  if (
    source.asset &&
    typeof source.asset === 'object' &&
    'url' in source.asset &&
    typeof source.asset.url === 'string' &&
    source.asset.url.trim()
  ) {
    return source.asset.url
  }

  return fallbackUrl
}
