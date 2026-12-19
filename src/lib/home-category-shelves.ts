import 'server-only'
import { serverEcommerceApi } from '@/lib/api-server'
import { homeCategoryShelfDescription } from '@/lib/home-category-copy'
import {
  HOME_SHELF_PAGE_SIZE,
  homeCategoryProductListParams,
} from '@/lib/store-shelves'
import type { Product } from '@/lib/types'

export type HomeCategoryRow = {
  name: string
  slug: string
}

export type StockedHomeCategoryShelf = HomeCategoryRow & {
  products: Product[]
  description: string
}

function sortProductsByName(products: Product[]): Product[] {
  return [...products].sort((a, b) =>
    (a.name || '').localeCompare(b.name || '', undefined, { sensitivity: 'base' }),
  )
}

function parseProductList(response: unknown): Product[] {
  const raw = Array.isArray(response)
    ? response
    : (response as { data?: Product[]; results?: Product[] })?.data
      || (response as { results?: Product[] })?.results
      || []
  return sortProductsByName(
    raw.filter((p: Product) => p.status !== 'archived').slice(0, HOME_SHELF_PAGE_SIZE),
  )
}

async function getHomeCategoryRows(): Promise<HomeCategoryRow[]> {
  const catRes = await serverEcommerceApi.categories.list()
  const catRaw = Array.isArray(catRes) ? catRes : (catRes as any)?.results || (catRes as any)?.data || []
  const sortedCategories = (catRaw as { name?: string; slug?: string }[])
    .filter((c) => String(c?.name || '').trim() && String(c?.slug || '').trim())
    .sort((a, b) => {
      const byName = String(a.name).localeCompare(String(b.name), undefined, { sensitivity: 'base' })
      if (byName !== 0) return byName
      return String(a.slug || '').localeCompare(String(b.slug || ''), undefined, { sensitivity: 'base' })
    })
  const seen = new Set<string>()
  return sortedCategories
    .filter((c) => {
      const slug = String(c.slug).trim().toLowerCase()
      if (seen.has(slug)) return false
      seen.add(slug)
      return true
    })
    .map((c) => ({
      name: String(c.name).trim(),
      slug: String(c.slug).trim(),
    }))
}

/** Categories with at least one active product — fetched server-side (no empty shelf flash). */
export async function getStockedHomeCategoryShelves(): Promise<StockedHomeCategoryShelf[]> {
  const rows = await getHomeCategoryRows()
  const settled = await Promise.allSettled(
    rows.map(async (row) => {
      const response = await serverEcommerceApi.products.list(
        homeCategoryProductListParams(row.slug),
      )
      const products = parseProductList(response)
      return {
        ...row,
        products,
        description: homeCategoryShelfDescription(row.slug, row.name),
      }
    }),
  )

  const shelves: StockedHomeCategoryShelf[] = []
  for (const result of settled) {
    if (result.status !== 'fulfilled') continue
    if (result.value.products.length === 0) continue
    shelves.push(result.value)
  }
  return shelves
}