import { describe, expect, it } from 'vitest'
import { businessCardExportSize } from '@/lib/business-card/dimensions'

describe('businessCardExportSize', () => {
  it('matches 300 DPI pixel sizes without bleed', () => {
    const size = businessCardExportSize(false)
    expect(size.widthMm).toBe(90)
    expect(size.heightMm).toBe(50)
    expect(size.widthPx).toBe(1063)
    expect(size.heightPx).toBe(591)
  })

  it('matches 300 DPI pixel sizes with bleed', () => {
    const size = businessCardExportSize(true)
    expect(size.widthMm).toBe(96)
    expect(size.heightMm).toBe(56)
    expect(size.widthPx).toBe(1134)
    expect(size.heightPx).toBe(661)
  })
})