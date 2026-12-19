export const QR_PNG_PIXEL_SIZE = 1024

export function qrPngFilename(slug: string): string {
  const safe = String(slug || 'link')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `past-and-present-${safe || 'qr'}-qr.png`
}

export function qrSvgFilename(slug: string): string {
  return qrPngFilename(slug).replace(/\.png$/, '.svg')
}

export function homepageQrBasename(): string {
  return 'past-and-present-homepage-qr'
}