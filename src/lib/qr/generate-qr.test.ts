import { describe, expect, it } from 'vitest'
import {
  generateQrPngDataUrl,
  generateQrSvgString,
} from '@/lib/qr/generate-qr'
import { QR_PNG_PIXEL_SIZE } from '@/lib/qr/constants'

describe('generate-qr', () => {
  it('throws when text is empty', async () => {
    await expect(generateQrPngDataUrl('')).rejects.toThrow(/required/i)
    await expect(generateQrSvgString('  ')).rejects.toThrow(/required/i)
  })

  it('generates PNG and SVG for a URL', async () => {
    const url = 'https://example.com/products/test-tool'
    const png = await generateQrPngDataUrl(url)
    expect(png.startsWith('data:image/png;base64,')).toBe(true)
    expect(png.length).toBeGreaterThan(100)

    const svg = await generateQrSvgString(url)
    expect(svg.trim().startsWith('<svg')).toBe(true)
    expect(svg).toContain('</svg>')
  })

  it('requests high-res PNG width', async () => {
    expect(QR_PNG_PIXEL_SIZE).toBe(1024)
  })
})