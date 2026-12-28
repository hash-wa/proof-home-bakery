import { createClient, type QueryParams } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env'

export const BAKERY_CACHE_TAG = 'bakery-content'

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
    })
  : null

export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = 60,
  tags = [BAKERY_CACHE_TAG],
}: {
  query: string
  params?: QueryParams
  revalidate?: number | false
  tags?: string[]
}): Promise<T | null> {
  if (!client) return null

  // In local dev, bypass Next.js Data Cache so every Studio publish appears immediately on refresh
  if (process.env.NODE_ENV === 'development') {
    return client.fetch<T>(query, params, {
      cache: 'no-store',
    })
  }

  return client.fetch<T>(query, params, {
    next: {
      revalidate,
      tags,
    },
  })
}
