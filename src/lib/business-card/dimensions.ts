const MM_TO_PX_300 = 300 / 25.4

export type BusinessCardLayoutId = 'classic-light' | 'workshop-dark' | 'split-accent'

export type BusinessCardExportSize = {
  widthMm: number
  heightMm: number
  widthPx: number
  heightPx: number
}

/** South African business card: 90 × 50 mm trim; optional 3 mm bleed per side → 96 × 56 mm. */
export function businessCardExportSize(includeBleed: boolean): BusinessCardExportSize {
  const widthMm = includeBleed ? 96 : 90
  const heightMm = includeBleed ? 56 : 50
  return {
    widthMm,
    heightMm,
    widthPx: Math.round(widthMm * MM_TO_PX_300),
    heightPx: Math.round(heightMm * MM_TO_PX_300),
  }
}

export const BUSINESS_CARD_SAFE_MM = { inset: 3 } as const