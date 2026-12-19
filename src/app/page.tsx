import type { Metadata } from 'next'
import Link from 'next/link'
import { serverEcommerceApi } from '@/lib/api-server'
import HomeServicesSection from '@/components/home/HomeServicesSection'
import HomeCategoryShelf from '@/components/home/HomeCategoryShelf'
import { getShareImage } from '@/lib/share-image'
import { Product } from '@/lib/types'
import { Sparkles, Package, TimerReset } from 'lucide-react'
import ProductCard from '@/components/products/ProductCard'
import PageHero from '@/components/hero/PageHero'
import { HOME_SHELF_PAGE_SIZE } from '@/lib/store-shelves'
import { getStockedHomeCategoryShelves } from '@/lib/home-category-shelves'
import { buildPageMetadata, SITE_TITLE } from '@/lib/seo-metadata'
import { STORE_DESCRIPTION } from '@/lib/storefront-branding'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const image = await getShareImage('home')
  return buildPageMetadata(SITE_TITLE, STORE_DESCRIPTION, {
    images: [{ url: image }],
  })
}

function sortProductsByName(products: Product[]): Product[] {
  return [...products].sort((a, b) =>
    (a.name || '').localeCompare(b.name || '', undefined, { sensitivity: 'base' }),
  )
}

async function getHomeData() {
  const settled = await Promise.allSettled([
    serverEcommerceApi.products.list({
      is_active: true,
      page_size: HOME_SHELF_PAGE_SIZE,
      bundle_only: 'true',
      ordering: 'name',
    }),
    serverEcommerceApi.products.list({
      is_active: true,
      page_size: HOME_SHELF_PAGE_SIZE,
      timed_only: 'true',
      ordering: 'name',
    }),
    getStockedHomeCategoryShelves(),
  ])

  const valueOrEmpty = (i: number): unknown =>
    settled[i].status === 'fulfilled'
      ? (settled[i] as PromiseFulfilledResult<unknown>).value
      : []

  const [bundlesRes, timedRes, categoryShelves] = settled.map((_, i) => valueOrEmpty(i))

  const bundlesRaw = Array.isArray(bundlesRes) ? bundlesRes : (bundlesRes as any)?.data || (bundlesRes as any)?.results || []
  const timedRaw = Array.isArray(timedRes) ? timedRes : (timedRes as any)?.data || (timedRes as any)?.results || []

  const bundlesProducts: Product[] = sortProductsByName(
    bundlesRaw.filter((p: Product) => p.status !== 'archived').slice(0, HOME_SHELF_PAGE_SIZE),
  )
  const timedProducts: Product[] = sortProductsByName(
    timedRaw.filter((p: Product) => p.status !== 'archived').slice(0, HOME_SHELF_PAGE_SIZE),
  )

  return {
    bundlesProducts,
    timedProducts,
    categoryShelves: Array.isArray(categoryShelves) ? categoryShelves : [],
  }
}

function DefaultHomeHero() {
  return (
    <section className="bg-gradient-to-br from-vintage-primary to-vintage-primary-dark text-white py-20 min-h-[24rem] sm:min-h-[28rem] md:min-h-[32rem] flex flex-col justify-center">
      <div className="container-wide">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair mb-6">
            Tools and hardware for every job on the bench
          </h1>
          <p className="text-xl text-green-100 mb-8">
            Cordless and hand tools, drill bits, welding and safety gear, and Ingco 20V bundles.
            Practical, affordable kit for DIYers and tradespeople, with delivery included in the price.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/products" className="btn bg-white text-vintage-primary hover:bg-gray-100">
              <Sparkles className="w-5 h-5 mr-2" />
              Shop all tools
            </Link>
            <Link href="/products?bundle_only=true" className="btn btn-secondary">
              View Ingco 20V bundles
            </Link>
          </div>
          <p className="mt-8 text-sm sm:text-base text-green-100/95 leading-relaxed border-t border-white/20 pt-6">
            90 products in stock · Delivery included in the price · Collect in Hartbeespoort · Secure
            payment with Yoco
          </p>
        </div>
      </div>
    </section>
  )
}

export default async function HomePage() {
  const { bundlesProducts, timedProducts, categoryShelves } = await getHomeData()

  return (
    <div className="min-h-screen">
      <PageHero pageSlug="home" fallback={<DefaultHomeHero />} />

      {bundlesProducts.length > 0 ? (
        <section className="py-16 bg-slate-50">
          <div className="container-wide">
            <div className="section-header">
              <div>
                <h2 className="section-title">Ingco 20V Bundles</h2>
                <p className="text-text-muted mt-1">
                  Tool, battery and charger pairings at a bundle price: drill kit with spare battery,
                  angle grinder with battery, and battery with fast charger.
                </p>
              </div>
              <Link href="/products?bundle_only=true" className="btn btn-secondary">
                <Package className="w-4 h-4 mr-2" />
                View all bundles
              </Link>
            </div>
            <div className="product-grid">
              {bundlesProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} homeQuickView imageLoading="lazy" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {categoryShelves.map((shelf, index) => (
        <HomeCategoryShelf
          key={shelf.slug}
          name={shelf.name}
          slug={shelf.slug}
          description={shelf.description}
          products={shelf.products}
          index={index}
        />
      ))}

      {timedProducts.length > 0 && (
        <section className="py-16 bg-amber-50/60">
          <div className="container-wide">
            <div className="section-header-modern">
              <div>
                <h2 className="section-title">Limited-time offers</h2>
                <p className="text-text-muted mt-1">
                  Short-run deals with a live countdown. When the timer ends, the offer ends.
                </p>
              </div>
              <Link href="/products?timed_only=true" className="btn btn-modern">
                <TimerReset className="w-4 h-4 mr-2" />
                View All
              </Link>
            </div>
            <div className="product-grid">
              {timedProducts.map((product: Product) => (
                <ProductCard key={product.id} product={product} homeQuickView imageLoading="lazy" />
              ))}
            </div>
          </div>
        </section>
      )}

      <HomeServicesSection />

      <section className="py-16 bg-gradient-to-r from-modern-primary to-modern-primary-dark text-white">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-playfair mb-4">
            Trade or bulk order?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Send us your tool list or repeat lines and we&apos;ll quote stock, collection in
            Hartbeespoort or delivery.
          </p>
          <Link href="/contact" className="btn btn-gold text-lg px-8 py-3">
            Request a quote
          </Link>
        </div>
      </section>
    </div>
  )
}