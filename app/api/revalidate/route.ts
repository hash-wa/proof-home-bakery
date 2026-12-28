import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { BAKERY_CACHE_TAG } from '@/sanity/lib/client'

type SanityWebhookPayload = {
  _type?: string
  _id?: string
}

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET?.trim()

    if (!secret) {
      return NextResponse.json(
        {
          revalidated: false,
          message: 'Missing SANITY_REVALIDATE_SECRET environment variable.',
        },
        { status: 500 },
      )
    }

    const { isValidSignature, body } = await parseBody<SanityWebhookPayload>(
      req,
      secret,
      true,
    )

    if (!isValidSignature) {
      return NextResponse.json(
        { revalidated: false, message: 'Invalid Sanity webhook signature.' },
        { status: 401 },
      )
    }

    // Expire cached Sanity data immediately so the very next visit renders the freshly published content
    revalidateTag(BAKERY_CACHE_TAG, { expire: 0 })
    revalidatePath('/')

    return NextResponse.json({
      revalidated: true,
      documentType: body?._type ?? null,
      now: Date.now(),
    })
  } catch (err) {
    console.error('[Sanity Revalidate Webhook] Error:', err)
    return NextResponse.json(
      { revalidated: false, message: 'Failed to process revalidation webhook.' },
      { status: 500 },
    )
  }
}
