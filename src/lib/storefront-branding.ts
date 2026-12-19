/** Canonical storefront positioning (overrides stale CMS defaults). */
export const STORE_TAGLINE = 'Tools, Workshop & Practical Hardware'

export const STORE_DESCRIPTION =
  'Workshop tools, practical hardware, and curated bundles from Past and Present in Hartbeespoort. Trade and bulk orders welcome — local collection or delivery across South Africa.'

export const DEFAULT_CONTACT = {
  email: 'info@pastandpresent.co.za',
  phone: '072 334 2211',
  address: 'Hartbeespoort, North West, 0240, South Africa',
} as const

const LEGACY_TAGLINE = /vintage\s*&\s*modern\s*treasures/i
const LEGACY_DESCRIPTION =
  /bakery|vintage treasures|modern finds|second-hand|sustainable shopping/i

const TEST_EMAIL = /test\.user/i

function coerceSiteString(v: unknown): string {
  if (typeof v === 'string') return v
  if (v == null) return ''
  return String(v)
}

export function normalizeTownSpelling(text: string): string {
  return text.replace(/Hrtbeespoort(e)?/gi, 'Hartbeespoort')
}

export function resolveSiteTagline(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v || LEGACY_TAGLINE.test(v)) return STORE_TAGLINE
  return v
}

export function resolveSiteDescription(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v || LEGACY_DESCRIPTION.test(v)) return STORE_DESCRIPTION
  return v
}

export function resolveContactEmail(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v || TEST_EMAIL.test(v)) return DEFAULT_CONTACT.email
  return v
}

export function resolveContactPhone(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v) return DEFAULT_CONTACT.phone
  return v
}

export function resolveContactAddress(fromApi: unknown): string {
  const raw = coerceSiteString(fromApi).trim()
  if (!raw) return DEFAULT_CONTACT.address
  const fixed = normalizeTownSpelling(raw)
  if (/online only/i.test(fixed) && /hartbeespoort/i.test(fixed)) {
    return DEFAULT_CONTACT.address
  }
  return fixed
}

export type PublicSiteBranding = {
  siteName: string
  tagline: string
  description: string
  contact: {
    email: string
    phone: string
    address: string
  }
}