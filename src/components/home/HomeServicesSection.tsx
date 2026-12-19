import Link from 'next/link'
import { ArrowRight, Package, Truck, Wrench, Boxes, MapPin, ClipboardList } from 'lucide-react'
import {
  SERVICES_SECTION_SUBTITLE,
  SERVICES_SECTION_TITLE,
} from '@/lib/services-section'
import { DEFAULT_CONTACT } from '@/lib/storefront-branding'

const OFFERINGS = [
  {
    icon: Wrench,
    title: 'Workshop tool sourcing',
    description:
      'Tell us what you are building or fixing — we will match Ingco, hardware, and consumables from our shelves or order in for you.',
  },
  {
    icon: Package,
    title: 'Starter kits & bundles',
    description:
      'Ready-made workshop kits and Ingco 20V bundles at a bundle price — drill kit, grinder kit, and charger packs.',
  },
  {
    icon: Boxes,
    title: 'Bulk & trade orders',
    description:
      'Contractors and small businesses can request volume pricing on consumables, drill bits, welding gear, and repeat lines.',
  },
  {
    icon: MapPin,
    title: 'Collection in Hartbeespoort',
    description: `Collect at ${DEFAULT_CONTACT.address} when it suits you. We will confirm when your order is ready.`,
  },
  {
    icon: Truck,
    title: 'Courier delivery',
    description:
      'We deliver across South Africa by courier, and delivery is already included in the price you see.',
  },
  {
    icon: ClipboardList,
    title: 'Product enquiries',
    description:
      'Not sure which bit, blade, or machine fits your job? Send dimensions or a photo — we will recommend what we would use.',
  },
] as const

export default function HomeServicesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-wide">
        <div className="section-header">
          <div>
            <h2 className="section-title">{SERVICES_SECTION_TITLE}</h2>
            <p className="text-text-muted mt-1">{SERVICES_SECTION_SUBTITLE}</p>
          </div>
          <Link href="/contact" className="btn btn-secondary">
            Get in touch <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
        <div className="article-grid">
          {OFFERINGS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card p-6 flex flex-col h-full">
              <div className="w-12 h-12 bg-vintage-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-vintage-primary" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-text">{title}</h3>
              <p className="text-sm text-text-muted mt-2 flex-1">{description}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-text-muted mt-8">
          Need a quote or trade account?{' '}
          <Link href="/contact" className="text-vintage-primary font-medium hover:underline">
            Contact us
          </Link>{' '}
          or browse{' '}
          <Link href="/products" className="text-vintage-primary font-medium hover:underline">
            the full catalogue
          </Link>
          .
        </p>
      </div>
    </section>
  )
}