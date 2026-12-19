import { describe, expect, it } from 'vitest'
import { homepageQrBasename, qrPngFilename, qrSvgFilename } from '@/lib/qr/constants'

describe('qr constants', () => {
  it('builds homepage filenames', () => {
    expect(homepageQrBasename()).toBe('past-and-present-homepage-qr')
    expect(qrPngFilename('homepage')).toBe('past-and-present-homepage-qr.png')
    expect(qrSvgFilename('my-product')).toBe('past-and-present-my-product-qr.svg')
  })
})