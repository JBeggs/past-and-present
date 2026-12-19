'use client'

import { useState } from 'react'
import { QrCode, X } from 'lucide-react'
import QrCodePanel from '@/components/qr/QrCodePanel'
import { productPublicUrl } from '@/lib/canonical-site-url'

export default function AdminProductQrButton({
  productSlug,
  productName,
}: {
  productSlug: string
  productName: string
}) {
  const [open, setOpen] = useState(false)
  const url = productPublicUrl(productSlug)

  return (
    <>
      <button
        type="button"
        className="p-2 text-text-muted hover:text-vintage-primary hover:bg-vintage-primary/5 rounded-lg transition-all"
        title="Product QR code"
        onClick={() => setOpen(true)}
      >
        <QrCode className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
      {open ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-xl shadow-xl max-w-lg w-full p-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-text text-sm">QR — {productName}</h3>
              <button type="button" onClick={() => setOpen(false)} className="text-text-muted">
                <X className="w-5 h-5" />
              </button>
            </div>
            <QrCodePanel targetUrl={url} fileBasename={productSlug} compact />
          </div>
        </div>
      ) : null}
    </>
  )
}