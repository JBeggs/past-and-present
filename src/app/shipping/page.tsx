import type { Metadata } from 'next'
import Link from 'next/link'
import { Truck, Package, MapPin, CheckCircle } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo-metadata'
import { DEFAULT_CONTACT } from '@/lib/storefront-branding'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata(
    'Delivery & Collection | Past and Present',
    'How delivery and collection work at Past and Present: delivery is included in the listed price, or collect in Hartbeespoort.',
  )
}

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-vintage-background">
      <section className="py-12 bg-vintage-primary text-white">
        <div className="container-wide">
          <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-2">
            Delivery &amp; Collection
          </h1>
          <p className="text-lg text-green-100 max-w-2xl">
            Delivery is included in the price you see. Prefer to fetch your order? Collect in Hartbeespoort.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="card p-6">
              <div className="w-12 h-12 bg-vintage-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-vintage-primary" />
              </div>
              <h2 className="text-lg font-semibold text-text mb-2">Delivery</h2>
              <p className="text-text-muted mb-4">
                Courier delivery across South Africa is built into every listed price — no surprise shipping
                line at checkout.
              </p>
              <ul className="text-sm text-text-light space-y-2">
                <li>Delivery included in the product price you see online</li>
                <li>We ship nationwide via our courier partners</li>
                <li>Tracking details are sent when your parcel is handed to the courier</li>
              </ul>
            </div>

            <div className="card p-6">
              <div className="w-12 h-12 bg-modern-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-modern-accent-dark" />
              </div>
              <h2 className="text-lg font-semibold text-text mb-2">Collection</h2>
              <p className="text-text-muted mb-4">
                Choose collection at checkout and we will let you know when your order is ready to hand over.
              </p>
              <p className="text-sm text-text-light flex items-start gap-2">
                <MapPin className="w-4 h-4 text-vintage-primary mt-0.5 shrink-0" />
                <span>{DEFAULT_CONTACT.address}</span>
              </p>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold font-playfair text-text flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-vintage-primary" />
              Tracking
            </h2>
            <p className="text-text-light">
              When your order ships by courier, we send tracking information by email or SMS where the courier
              provides it. For collection orders, we contact you when everything is packed and ready.
            </p>
          </div>

          <div className="mt-12 p-6 bg-white rounded-lg border border-gray-200">
            <h3 className="font-semibold text-text mb-2">Questions about delivery or collection?</h3>
            <p className="text-text-muted mb-4">
              Get in touch and we will confirm stock, timing, and the best option for your order.
            </p>
            <Link href="/contact" className="btn btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}