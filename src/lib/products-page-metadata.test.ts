import { describe, expect, it } from 'vitest'
import { resolveProductsPageSeo } from '@/lib/products-page-metadata'

describe('resolveProductsPageSeo', () => {
  it('returns catalog default metadata', () => {
    const seo = resolveProductsPageSeo({}, [])
    expect(seo.title).toBe('Tools & Hardware | Past and Present')
    expect(seo.description).toMatch(/90 tools/)
  })

  it('returns bundle metadata', () => {
    const seo = resolveProductsPageSeo({ bundle_only: 'true' }, [])
    expect(seo.title).toContain('Ingco 20V Bundles')
  })

  it('returns category metadata', () => {
    const seo = resolveProductsPageSeo(
      { category: 'hardware' },
      [{ slug: 'hardware', name: 'Hardware' }],
    )
    expect(seo.title).toBe('Hardware | Past and Present')
  })
})