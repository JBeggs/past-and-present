'use client'

import { useEffect, useState } from 'react'
import { X, QrCode } from 'lucide-react'
import QrCodePanel from '@/components/qr/QrCodePanel'
import { productPublicUrl } from '@/lib/canonical-site-url'

type ProductQrShareModalProps = {
  open: boolean
  onClose: () => void
  productSlug: string
  productName: string
}

export default function ProductQrShareModal({
  open,
  onClose,
  productSlug,
  productName,
}: ProductQrShareModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const url = productPublicUrl(productSlug)

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <button type="button" className="absolute inset-0 bg-black/50" aria-label="Close" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-vintage-primary" />
            <h2 className="font-semibold text-text">Product QR &amp; link</h2>
          </div>
          <button type="button" className="p-1 text-text-muted hover:text-text" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-text-muted mb-4 line-clamp-2">{productName}</p>
        <QrCodePanel targetUrl={url} fileBasename={productSlug} compact />
      </div>
    </div>
  )
}

export function ProductQrShareButton({
  productSlug,
  productName,
}: {
  productSlug: string
  productName: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="btn btn-secondary text-sm inline-flex items-center gap-2"
        onClick={() => setOpen(true)}
      >
        <QrCode className="w-4 h-4" />
        QR / Share
      </button>
      <ProductQrShareModal
        open={open}
        onClose={() => setOpen(false)}
        productSlug={productSlug}
        productName={productName}
      />
    </>
  )
}