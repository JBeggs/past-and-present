import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/hero/PageHero'
import { getShareImage } from '@/lib/share-image'
import { serverEcommerceApi, serverNewsApi } from '@/lib/api-server'
import { getProductConditionLabel, hasVintageTag } from '@/lib/product-utils'
import AboutPageClient, { AnimatedSection, AnimatedCard } from '@/components/about/AboutPageClient'
import { Clock, Wrench, Heart, Truck, Zap, Link2, Package } from 'lucide-react'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const image = await getShareImage('about')
  return {
    openGraph: { images: [{ url: image }] },
    twitter: { card: 'summary_large_image', images: [image] },
  }
}

async function getAboutContent() {
  try {
    const articlesData = await serverNewsApi.articles.getBySlug('about')
    const articles = Array.isArray(articlesData) ? articlesData : (articlesData as any)?.results || []
    return articles[0] || null
  } catch (error) {
    console.error('Error fetching about content:', error)
    return null
  }
}

async function getSampleProducts() {
  try {
    const [featured, vintage] = await Promise.all([
      serverEcommerceApi.products.list({ is_active: true, featured: true, page_size: 3 }),
      serverEcommerceApi.products.list({ is_active: true, tags: 'vintage', page_size: 2 }),
    ])
    const featuredRaw = Array.isArray(featured) ? featured : (featured as any)?.data || (featured as any)?.results || []
    const vintageRaw = Array.isArray(vintage) ? vintage : (vintage as any)?.data || (vintage as any)?.results || []
    const combined = [...featuredRaw, ...vintageRaw].filter((p: any) => p.status !== 'archived')
    return combined.slice(0, 4)
  } catch {
    return []
  }
}

export default async function AboutPage() {
  const [aboutArticle, sampleProducts] = await Promise.all([
    getAboutContent(),
    getSampleProducts(),
  ])

  const sections = [
    { id: 'story', label: 'Our Story' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'believe', label: 'What We Believe' },
    ...(sampleProducts.length > 0 ? [{ id: 'examples', label: 'From the shelves' }] : []),
  ]

  return (
    <div className="min-h-screen bg-vintage-background">
      <PageHero pageSlug="about" />
      {/* Hero */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-vintage-primary to-vintage-primary-dark text-white">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-playfair mb-6">
              Our Story
            </h1>
            <p className="text-xl text-green-100">
              Practical tools and hardware from Hartbeespoort — online ordering, local collection, and courier delivery
            </p>
          </div>
        </div>
      </section>

      <AboutPageClient sections={sections}>
      {/* Our Story */}
      <AnimatedSection id="story" className="py-16">
        <div className="container-narrow">
          {aboutArticle ? (
            <div className="article-content" dangerouslySetInnerHTML={{ __html: aboutArticle.content }} />
          ) : (
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-text-light leading-relaxed mb-6">
                Past and Present supplies workshop tools, hardware, and consumables to DIYers, tradespeople,
                and small businesses around Hartbeespoort and across South Africa. We stock familiar brands,
                bundle common jobs into kits, and help you find the right bit, blade, or machine for the work
                you have on the bench.
              </p>
              <p className="text-lg text-text-light leading-relaxed">
                Order online, collect locally when it suits you, or choose courier delivery. For repeat lines
                and bulk orders, get in touch — we will quote stock and lead times plainly.
              </p>
            </div>
          )}
        </div>
      </AnimatedSection>

      {/* How It Works */}
      <AnimatedSection id="how-it-works" className="py-16 bg-vintage-background">
        <div className="container-narrow">
          <h2 className="text-2xl md:text-3xl font-bold font-playfair text-text mb-6 flex items-center gap-3">
            <Zap className="w-8 h-8 text-vintage-primary" />
            How shopping works
          </h2>
          <div className="space-y-6 text-text-light leading-relaxed">
            <p className="text-lg">
              Browse by category — hardware, consumables, Ingco power tools, welding gear, and more.
              Add items to your cart, choose collection in Hartbeespoort or courier delivery at checkout,
              and pay securely with Yoco.
            </p>
            <div className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-vintage-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Link2 className="w-6 h-6 text-vintage-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-text mb-2">Stock updates</h3>
                <p className="text-text-muted text-sm">
                  Our catalogue is updated as new lines arrive. Category shelves on the home page show
                  what is in stock now; if something is unavailable, checkout will tell you before you pay.
                </p>
              </div>
            </div>
            <p className="text-text-light">
              Not sure which product fits your job? Use the contact form with dimensions or a photo —
              we will recommend from what we carry or source it for you.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* What We Believe */}
      <AnimatedSection id="believe" className="py-16 bg-white" stagger>
        <div className="container-narrow">
          <h2 className="text-2xl font-bold font-playfair text-text mt-12 mb-6">What We Believe</h2>
          <div className="grid md:grid-cols-2 gap-6 my-8">
            <AnimatedCard className="card-vintage p-6 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-vintage-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Wrench className="w-6 h-6 text-vintage-primary" />
              </div>
              <h3 className="font-semibold text-text mb-2">Gear that earns its place</h3>
              <p className="text-text-muted text-sm">
                We stock tools and hardware meant for daily use — not shelf fillers.
              </p>
            </AnimatedCard>
            <AnimatedCard className="card p-6 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-modern-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-modern-primary" />
              </div>
              <h3 className="font-semibold text-text mb-2">Plain pricing</h3>
              <p className="text-text-muted text-sm">
                Prices are listed in rands on the site. Bulk and trade enquiries get a written quote.
              </p>
            </AnimatedCard>
            <AnimatedCard className="card p-6 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-vintage-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-vintage-accent" />
              </div>
              <h3 className="font-semibold text-text mb-2">Personal Touch</h3>
              <p className="text-text-muted text-sm">
                We believe shopping should be personal. Our team is always here to help
                you find exactly what you&apos;re looking for.
              </p>
            </AnimatedCard>
            <AnimatedCard className="card p-6 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-text mb-2">Collection or courier</h3>
              <p className="text-text-muted text-sm">
                Pick up in Hartbeespoort or ship nationwide — delivery options and fees are shown at checkout.
              </p>
            </AnimatedCard>
          </div>
          <h2 className="text-2xl font-bold font-playfair text-text mt-12 mb-6">Our Promise</h2>
          <p className="text-text-light leading-relaxed mb-6">
            When you shop with Past and Present, you deal with a local team that knows the stock —
            not a faceless marketplace. We describe items honestly and pack orders properly for collection
            or courier.
          </p>
          <p className="text-text-light leading-relaxed">
            If something is not right, contact us. We would rather sort it out than hide behind fine print.
          </p>
        </div>
      </AnimatedSection>

      {/* Product Examples */}
      {sampleProducts.length > 0 && (
        <AnimatedSection id="examples" className="py-16 bg-vintage-background">
          <div className="container-wide">
            <h2 className="text-2xl md:text-3xl font-bold font-playfair text-text mb-2 flex items-center gap-3">
              <Package className="w-8 h-8 text-vintage-primary" />
              From the shelves
            </h2>
            <p className="text-text-muted mb-8 max-w-2xl">
              A sample of tools and hardware currently listed online.
            </p>
            <div className="product-grid">
              {sampleProducts.map((product: any) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className={`group relative flex flex-col overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                    hasVintageTag(product)
                      ? 'product-card-vintage'
                      : 'product-card-modern'
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-50">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <Package className="w-12 h-12 text-vintage-primary/30" />
                      </div>
                    )}
                    {(() => {
                      const conditionLabel = getProductConditionLabel(product)
                      if (conditionLabel === '—') return null
                      return (
                        <span className={`tag absolute top-2 left-2 ${
                          conditionLabel === 'Vintage' ? 'tag-vintage' : 'tag-new'
                        }`}>
                          {conditionLabel}
                        </span>
                      )
                    })()}
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-text group-hover:text-vintage-primary transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-text-muted mt-1 line-clamp-2 flex-1">{product.description}</p>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className="price">R{Number(product.price || 0).toFixed(2)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/products" className="btn btn-primary">
                View All Products
              </Link>
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-modern-primary text-white">
        <div className="container-wide text-center">
          <h2 className="text-3xl font-bold font-playfair mb-4">
            Ready to Explore?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Browse hardware, consumables, power tools, and workshop bundles online.
          </p>
          <Link href="/products" className="btn btn-gold text-lg px-8 py-3">
            Shop Now
          </Link>
        </div>
      </section>
      </AboutPageClient>
    </div>
  )
}
