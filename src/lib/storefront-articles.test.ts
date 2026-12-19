import { describe, expect, it } from 'vitest'
import { filterStorefrontServiceArticles, isSoftwareAgencyArticle } from '@/lib/storefront-articles'

describe('storefront-articles', () => {
  it('flags software-agency articles and jobs category', () => {
    expect(
      isSoftwareAgencyArticle({
        slug: 'flutter-lets-one-codebase-reach-android-and-iosif-your-backend-is-ready',
        category: { name: 'jobs' },
      }),
    ).toBe(true)
    expect(
      isSoftwareAgencyArticle({
        slug: 'smart-sourcing-beats-endless-scrolling-on-gumtree-and-junk-mail',
        category: { name: 'Sourcing' },
      }),
    ).toBe(false)
  })

  it('filters software articles from storefront lists', () => {
    const filtered = filterStorefrontServiceArticles([
      { slug: 'django-is-boringand-that-is-exactly-why-your-shop-should-run-on-it' },
      { slug: 'local-pickup-hartbeespoort', title: 'Collection in Hartbeespoort' },
    ])
    expect(filtered).toHaveLength(1)
    expect(filtered[0].slug).toBe('local-pickup-hartbeespoort')
  })
})