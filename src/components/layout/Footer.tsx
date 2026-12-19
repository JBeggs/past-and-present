import { serverNewsApi } from '@/lib/api-server'
import { getPublicSiteBranding } from '@/lib/public-site-branding'
import FooterClient from './FooterClient'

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

    const menuItems = [
      { title: 'Products', href: '/products' },
      { title: 'Services', href: '/articles' },
      { title: 'About', href: '/about' },
    ]

    return {
      siteName: branding.siteName,
      description: branding.description,
      logo: settingsMap.site_logo || null,
      contact: branding.contact,
      social: {
        facebook: settingsMap.social_facebook || '',
        twitter: settingsMap.social_twitter || '',
        instagram: settingsMap.social_instagram || '',
      },
      menuItems,
    }
  } catch (error) {
    console.error('Error fetching footer data:', error)
    const branding = await getPublicSiteBranding().catch(() => null)
    return {
      siteName: branding?.siteName || 'Past and Present',
      description: branding?.description || '',
      logo: null as string | null,
      contact: branding?.contact || { address: '', phone: '', email: '' },
      social: {
        facebook: '',
        twitter: '',
        instagram: '',
      },
      menuItems: [
        { title: 'Products', href: '/products' },
        { title: 'Services', href: '/articles' },
        { title: 'About', href: '/about' },
      ],
    }
  }
}

export async function Footer() {
  const { siteName, description, contact, social, menuItems, logo } = await getFooterData()

  return (
    <FooterClient
      siteName={siteName}
      description={description}
      contact={contact}
      social={social}
      menuItems={menuItems}
      logoUrl={logo || null}
    />
  )
}