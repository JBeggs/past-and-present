import { serverNewsApi } from '@/lib/api-server'
import { getPublicSiteBranding } from '@/lib/public-site-branding'
import { hardwareListingHref } from '@/lib/store-shelves'
import FooterClient from './FooterClient'

const SHOP_LINKS = [
  { title: 'All Products', href: '/products' },
  { title: 'Bundles', href: '/products?bundle_only=true' },
  { title: 'Hardware', href: hardwareListingHref() },
  { title: 'Services', href: '/articles' },
  { title: 'About', href: '/about' },
]

async function getFooterData() {
  try {
    const branding = await getPublicSiteBranding()
    const settingsData: any = await serverNewsApi.siteSettings.list()
    const settingsArray = Array.isArray(settingsData) ? settingsData : (settingsData?.results || [])
    const settingsMap: Record<string, any> = {}

    settingsArray.forEach((setting: any) => {
      try {
        settingsMap[setting.key] =
          setting.type === 'json' ? JSON.parse(setting.value) : setting.value
      } catch {
        settingsMap[setting.key] = setting.value
      }
    })

    return {
      siteName: branding.siteName,
      description: branding.footerDescription,
      logo: settingsMap.site_logo || null,
      contact: branding.contact,
      social: {
        facebook: settingsMap.social_facebook || '',
        twitter: settingsMap.social_twitter || '',
        instagram: settingsMap.social_instagram || '',
      },
      shopLinks: SHOP_LINKS,
    }
  } catch (error) {
    console.error('Error fetching footer data:', error)
    const branding = await getPublicSiteBranding().catch(() => null)
    return {
      siteName: branding?.siteName || 'Past and Present',
      description: branding?.footerDescription || '',
      logo: null as string | null,
      contact: branding?.contact || { address: '', phone: '', email: '' },
      social: {
        facebook: '',
        twitter: '',
        instagram: '',
      },
      shopLinks: SHOP_LINKS,
    }
  }
}

export async function Footer() {
  const { siteName, description, contact, social, shopLinks, logo } = await getFooterData()

  return (
    <FooterClient
      siteName={siteName}
      description={description}
      contact={contact}
      social={social}
      shopLinks={shopLinks}
      logoUrl={logo || null}
    />
  )
}