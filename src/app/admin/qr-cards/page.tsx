import { getPublicSiteBranding } from '@/lib/public-site-branding'
import { homepagePublicUrl } from '@/lib/canonical-site-url'
import { serverNewsApi } from '@/lib/api-server'
import QrCardsClient from './QrCardsClient'

export const dynamic = 'force-dynamic'

async function getLogoUrl(): Promise<string | null> {
  try {
    const settingsData: unknown = await serverNewsApi.siteSettings.list()
    const settingsArray = Array.isArray(settingsData)
      ? settingsData
      : (settingsData as { results?: { key: string; value: string }[] })?.results || []
    const row = settingsArray.find((s) => s.key === 'site_logo')
    return row?.value || null
  } catch {
    return null
  }
}

export default async function QrCardsAdminPage() {
  const [branding, logoUrl] = await Promise.all([getPublicSiteBranding(), getLogoUrl()])
  return (
    <QrCardsClient
      initial={{
        storeName: branding.siteName,
        tagline: branding.tagline,
        logoUrl,
        siteUrl: homepagePublicUrl(),
        email: branding.contact.email,
        phone: branding.contact.phone,
        address: branding.contact.address,
      }}
    />
  )
}