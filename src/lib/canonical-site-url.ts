import { publicSiteOrigin } from '@/lib/product-seo'

/** Canonical public storefront origin (no trailing slash). */
export function canonicalStorefrontOrigin(): string {
  return publicSiteOrigin() || 'https://past-and-present.co.za'
}

export function productPublicUrl(slug: string): string {
  const base = canonicalStorefrontOrigin()
  const safe = encodeURIComponent(String(slug || '').trim())
  return `${base}/products/${safe}`
}

export function homepagePublicUrl(): string {
  const base = canonicalStorefrontOrigin()
  return `${base}/`
}