/** Canonical storefront positioning (overrides stale CMS defaults). */
export const STORE_TAGLINE = 'Tools, Workshop & Practical Hardware'

export const STORE_DESCRIPTION =
  'Cordless and hand tools, drill bits, welding and safety gear, and Ingco 20V bundles from Past and Present in Hartbeespoort. Delivery included in the price.'

export const FOOTER_BRAND_DESCRIPTION =
  'Tools, workshop gear and practical hardware from Hartbeespoort. Delivery included in the price.'

export const DEFAULT_CONTACT = {
  email: 'django.python.pro@gmail.com',
  phone: '0725235515',
  address: '6 Paddle Power Rd, Broederstroom, Brits, North West',
} as const

const LEGACY_TAGLINE = /vintage\s*&\s*modern\s*treasures/i
const LEGACY_DESCRIPTION =
  /bakery|vintage treasures|modern finds|second-hand|sustainable shopping|trade and bulk orders welcome/i

const LEGACY_EMAIL = /test\.user|info@pastandpresent/i
const LEGACY_PHONE = /072\s*334\s*2211|0723342211/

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

export function resolveFooterDescription(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v || LEGACY_DESCRIPTION.test(v) || /bakery/i.test(v)) return FOOTER_BRAND_DESCRIPTION
  return FOOTER_BRAND_DESCRIPTION
}

export function resolveContactEmail(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim()
  if (!v || LEGACY_EMAIL.test(v)) return DEFAULT_CONTACT.email
  return DEFAULT_CONTACT.email
}

export function resolveContactPhone(fromApi: unknown): string {
  const v = coerceSiteString(fromApi).trim().replace(/\s/g, '')
  if (!v || LEGACY_PHONE.test(v)) return DEFAULT_CONTACT.phone
  return DEFAULT_CONTACT.phone
}

export function resolveContactAddress(fromApi: unknown): string {
  const raw = coerceSiteString(fromApi).trim()
  if (!raw || /online only/i.test(raw) || /hartbeespoort,\s*nw/i.test(raw)) {
    return DEFAULT_CONTACT.address
  }
  return DEFAULT_CONTACT.address
}

export type PublicSiteBranding = {
  siteName: string
  tagline: string
  description: string
  footerDescription: string
  contact: {
    email: string
    phone: string
    address: string
  }
}