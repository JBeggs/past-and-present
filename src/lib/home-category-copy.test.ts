import { describe, expect, it } from 'vitest'
import { homeCategoryShelfDescription } from '@/lib/home-category-copy'

describe('homeCategoryShelfDescription', () => {
  it('returns specific copy for hardware', () => {
    expect(homeCategoryShelfDescription('hardware', 'Hardware')).toMatch(/Hand tools/)
  })

  it('returns default for unmapped stocked categories', () => {
    expect(homeCategoryShelfDescription('home-garden', 'Home & Garden')).toMatch(/delivery included/)
  })
})