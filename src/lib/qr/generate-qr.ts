import QRCode from 'qrcode'
import { QR_PNG_PIXEL_SIZE } from '@/lib/qr/constants'

export async function generateQrPngDataUrl(text: string): Promise<string> {
  const trimmed = String(text || '').trim()
  if (!trimmed) {
    throw new Error('QR code text is required.')
  }
  return QRCode.toDataURL(trimmed, {
    width: QR_PNG_PIXEL_SIZE,
    margin: 2,
    errorCorrectionLevel: 'M',
  })
}

export async function generateQrSvgString(text: string): Promise<string> {
  const trimmed = String(text || '').trim()
  if (!trimmed) {
    throw new Error('QR code text is required.')
  }
  return QRCode.toString(trimmed, {
    type: 'svg',
    margin: 2,
    errorCorrectionLevel: 'M',
  })
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function downloadTextFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function copyTextToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}