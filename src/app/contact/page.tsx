import type { Metadata } from 'next'
import PageHero from '@/components/hero/PageHero'
import { getShareImage } from '@/lib/share-image'
import { serverNewsApi } from '@/lib/api-server'
import { getPublicSiteBranding } from '@/lib/public-site-branding'
import { buildPageMetadata } from '@/lib/seo-metadata'
import ContactForm from './ContactForm'

export async function generateMetadata(): Promise<Metadata> {
  const image = await getShareImage('contact')
  return buildPageMetadata(
    'Contact Us | Past and Present',
    'Ask about a tool, request a trade or bulk quote, or arrange collection in Hartbeespoort. Get in touch with Past and Present.',
    { images: [{ url: image }] },
  )
}

async function getContactData() {
  try {
    const settingsData: any = await serverNewsApi.siteSettings.list()
    const settingsArray = Array.isArray(settingsData) ? settingsData : (settingsData?.results || [])
    const settingsMap: Record<string, any> = {}
    settingsArray.forEach((setting: any) => {
      try {
        settingsMap[setting.key] = setting.type === 'json'
          ? JSON.parse(setting.value)
          : setting.value
      } catch {
        settingsMap[setting.key] = setting.value
      }
    })
    const branding = await getPublicSiteBranding()
    return {
      contact: branding.contact,
      // Store hours are not confirmed yet — omit until CMS values are verified.
      businessHours: {} as Record<string, string>,
    }
  } catch (error) {
    console.error('Error fetching contact data:', error)
    const branding = await getPublicSiteBranding().catch(() => null)
    return {
      contact: branding?.contact ?? { email: '', phone: '', address: '' },
      businessHours: {} as Record<string, string>,
    }
  }
}

export default async function ContactPage() {
  const { contact, businessHours } = await getContactData()

  return (
    <div className="min-h-screen bg-vintage-background">
      <PageHero pageSlug="contact" />
      <section className="py-12 bg-vintage-primary text-white">
        <div className="container-wide">
          <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-2">Contact Past and Present</h1>
          <p className="text-lg text-green-100 max-w-2xl">
            Questions about a tool, a bundle or a trade order? Send us a message and we&apos;ll get back to you.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="container-wide">
          <ContactForm contact={contact} businessHours={businessHours} />
        </div>
      </section>
    </div>
  )
}