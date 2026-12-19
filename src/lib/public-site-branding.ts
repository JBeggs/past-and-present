import 'server-only'
import { coerceSiteString, getSiteSettingsMap } from '@/lib/site-settings'
import {
  resolveContactAddress,
  resolveContactEmail,
  resolveContactPhone,
  resolveFooterDescription,
  resolveSiteDescription,
  resolveSiteTagline,
  type PublicSiteBranding,
} from '@/lib/storefront-branding'

export type { PublicSiteBranding }

/** Shared branding for layout, header, footer, contact, and OG fallbacks. */
export async function getPublicSiteBranding(): Promise<PublicSiteBranding> {
  const map = await getSiteSettingsMap()
  const siteName = coerceSiteString(map.site_name).trim() || 'Past and Present'
  return {
    siteName,
    tagline: resolveSiteTagline(map.site_tagline),
    description: resolveSiteDescription(map.site_description),
    footerDescription: resolveFooterDescription(map.site_description),
    contact: {
      email: resolveContactEmail(map.contact_email),
      phone: resolveContactPhone(map.contact_phone),
      address: resolveContactAddress(map.contact_address),
    },
  }
}