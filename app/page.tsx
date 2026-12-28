import { BakeryHomeClient } from '@/components/BakeryHomeClient'
import { getBakeryContent } from '@/sanity/lib/getBakeryContent'

// Short ISR revalidation (60s) so Hannah's Sanity Studio updates appear quickly without manual redeploys
export const revalidate = 60

export default async function HomePage() {
  const content = await getBakeryContent()
  return <BakeryHomeClient content={content} />
}
