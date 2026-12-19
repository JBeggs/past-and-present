import type { Metadata } from 'next'

export const SITE_TITLE = 'Past and Present | Tools, Workshop & Practical Hardware'

type OgImage = NonNullable<NonNullable<Metadata['openGraph']>['images']>

export function buildPageMetadata(
  title: string,
  description: string,
  options?: { images?: OgImage },
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      ...(options?.images ? { images: options.images } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(options?.images ? { images: options.images } : {}),
    },
  }
}