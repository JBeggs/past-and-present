import type { BusinessCardLayoutId } from '@/lib/business-card/dimensions'
import { businessCardExportSize, BUSINESS_CARD_SAFE_MM } from '@/lib/business-card/dimensions'

export type BusinessCardFields = {
  storeName: string
  tagline: string
  personName: string
  personRole: string
  phone: string
  email: string
  address: string
  website: string
  accentColor: string
  layout: BusinessCardLayoutId
  includeBleed: boolean
  showCropMarks: boolean
  qrDataUrl: string
  logoUrl?: string | null
}

const MM_TO_PX = 300 / 25.4

function mm(px: number): number {
  return px * MM_TO_PX
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('Could not load image for business card.'))
    img.src = src
  })
}

function drawCropMarks(ctx: CanvasRenderingContext2D, w: number, h: number, bleedPx: number) {
  const len = mm(4)
  const trimX = bleedPx
  const trimY = bleedPx
  const trimW = w - bleedPx * 2
  const trimH = h - bleedPx * 2
  ctx.strokeStyle = '#333'
  ctx.lineWidth = 0.75
  const marks: [number, number, number, number][] = [
    [trimX, trimY, trimX, trimY + len],
    [trimX, trimY, trimX + len, trimY],
    [trimX + trimW, trimY, trimX + trimW - len, trimY],
    [trimX + trimW, trimY, trimX + trimW, trimY + len],
    [trimX, trimY + trimH, trimX, trimY + trimH - len],
    [trimX, trimY + trimH, trimX + len, trimY + trimH],
    [trimX + trimW, trimY + trimH, trimX + trimW, trimY + trimH - len],
    [trimX + trimW, trimY + trimH, trimX + trimW - len, trimY + trimH],
  ]
  for (const [x1, y1, x2, y2] of marks) {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }
}

export async function renderBusinessCardCanvas(fields: BusinessCardFields): Promise<HTMLCanvasElement> {
  const size = businessCardExportSize(fields.includeBleed)
  const canvas = document.createElement('canvas')
  canvas.width = size.widthPx
  canvas.height = size.heightPx
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not available.')

  const bleedPx = fields.includeBleed ? mm(3) : 0
  const safeInset = mm(BUSINESS_CARD_SAFE_MM.inset) + bleedPx

  const bg =
    fields.layout === 'workshop-dark'
      ? '#2d3e2f'
      : fields.layout === 'split-accent'
        ? '#faf8f5'
        : '#ffffff'
  const textColor =
    fields.layout === 'workshop-dark' ? '#f5f5f0' : '#1a1a1a'
  const muted = fields.layout === 'workshop-dark' ? '#c8d4c4' : '#4a4a4a'

  ctx.fillStyle = bg
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  if (fields.layout === 'split-accent') {
    ctx.fillStyle = fields.accentColor || '#6b4c2e'
    ctx.fillRect(bleedPx, bleedPx, mm(12), canvas.height - bleedPx * 2)
  }

  let textX = safeInset
  const textMaxW = canvas.width - safeInset * 2 - mm(28)
  const qrSize = mm(22)
  const qrX = canvas.width - safeInset - qrSize
  const qrY = canvas.height / 2 - qrSize / 2

  if (fields.logoUrl) {
    try {
      const logo = await loadImage(fields.logoUrl)
      const logoH = mm(10)
      const logoW = (logo.width / logo.height) * logoH
      ctx.drawImage(logo, textX, safeInset, logoW, logoH)
      textX = safeInset
    } catch {
      /* omit logo */
    }
  }

  let y = safeInset + (fields.logoUrl ? mm(12) : 0)
  ctx.fillStyle = textColor
  ctx.font = `bold ${mm(4.2)}px Georgia, serif`
  ctx.fillText(fields.storeName.slice(0, 48), textX, y, textMaxW)
  y += mm(5)
  ctx.font = `${mm(2.6)}px Arial, sans-serif`
  ctx.fillStyle = muted
  ctx.fillText(fields.tagline.slice(0, 64), textX, y, textMaxW)
  y += mm(4)

  if (fields.personName.trim()) {
    ctx.fillStyle = textColor
    ctx.font = `600 ${mm(3)}px Arial, sans-serif`
    ctx.fillText(fields.personName.trim(), textX, y, textMaxW)
    y += mm(3.5)
    if (fields.personRole.trim()) {
      ctx.fillStyle = muted
      ctx.font = `${mm(2.4)}px Arial, sans-serif`
      ctx.fillText(fields.personRole.trim(), textX, y, textMaxW)
      y += mm(3.5)
    }
  }

  y += mm(1)
  ctx.font = `${mm(2.5)}px Arial, sans-serif`
  ctx.fillStyle = textColor
  const lines = [
    fields.phone && `Tel / WhatsApp: ${fields.phone}`,
    fields.email,
    fields.website.replace(/^https?:\/\//, ''),
    fields.address,
  ].filter(Boolean)
  for (const line of lines) {
    ctx.fillText(String(line).slice(0, 70), textX, y, textMaxW)
    y += mm(3.2)
  }

  const qrImg = await loadImage(fields.qrDataUrl)
  const pad = mm(1.5)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(qrX - pad, qrY - pad, qrSize + pad * 2, qrSize + pad * 2)
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize)

  if (fields.showCropMarks && fields.includeBleed) {
    drawCropMarks(ctx, canvas.width, canvas.height, bleedPx)
  }

  return canvas
}

export async function exportBusinessCardPng(fields: BusinessCardFields): Promise<string> {
  const canvas = await renderBusinessCardCanvas(fields)
  return canvas.toDataURL('image/png')
}

export async function exportBusinessCardPdf(fields: BusinessCardFields): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const canvas = await renderBusinessCardCanvas(fields)
  const size = businessCardExportSize(fields.includeBleed)
  const dataUrl = canvas.toDataURL('image/png')
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [size.widthMm, size.heightMm],
  })
  doc.addImage(dataUrl, 'PNG', 0, 0, size.widthMm, size.heightMm)
  return doc.output('blob')
}