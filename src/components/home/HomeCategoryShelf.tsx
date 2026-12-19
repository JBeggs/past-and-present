import Link from 'next/link'
import { Package } from 'lucide-react'
import ProductCard from '@/components/products/ProductCard'
import { categoryViewAllHref } from '@/lib/store-shelves'
import type { Product } from '@/lib/types'

type HomeCategoryShelfProps = {
  name: string
  slug: string
  description: string
  products: Product[]
  index: number
}

export default function HomeCategoryShelf({
  name,
  slug,
  description,
  products,
  index,
}: HomeCategoryShelfProps) {
  if (products.length === 0) return null

  return (
    <section
      className={`py-16 content-auto ${index % 2 === 0 ? 'bg-zinc-100' : 'bg-emerald-50/80'}`}
    >
      <div className="container-wide">
        <div className="section-header">
          <div>
            <h2 className="section-title">{name}</h2>
            <p className="text-text-muted mt-1">{description}</p>
          </div>
          <Link href={categoryViewAllHref(slug)} className="btn btn-secondary">
            <Package className="w-4 h-4 mr-2" />
            View All
          </Link>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} homeQuickView imageLoading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}