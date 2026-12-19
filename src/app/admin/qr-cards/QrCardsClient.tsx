'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Loader2, Search } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ecommerceApi } from '@/lib/api'
import type { Product } from '@/lib/types'
import QrCodePanel from '@/components/qr/QrCodePanel'
import { homepageQrBasename } from '@/lib/qr/constants'
import { productPublicUrl } from '@/lib/canonical-site-url'
import {
  type BusinessCardLayoutId,
  businessCardExportSize,
} from '@/lib/business-card/dimensions'
import {
  exportBusinessCardPdf,
  exportBusinessCardPng,
  type BusinessCardFields,
} from '@/lib/business-card/render-business-card'
import { generateQrPngDataUrl } from '@/lib/qr/generate-qr'
import { downloadDataUrl } from '@/lib/qr/generate-qr'
import { useToast } from '@/contexts/ToastContext'
import { DEFAULT_CONTACT, STORE_TAGLINE } from '@/lib/storefront-branding'

export type QrCardsInitialProps = {
  storeName: string
  tagline: string
  logoUrl: string | null
  siteUrl: string
  email: string
  phone: string
  address: string
}

const LAYOUTS: { id: BusinessCardLayoutId; label: string }[] = [
  { id: 'classic-light', label: 'Classic Light' },
  { id: 'workshop-dark', label: 'Workshop Dark' },
  { id: 'split-accent', label: 'Split Accent' },
]

export default function QrCardsClient({ initial }: { initial: QrCardsInitialProps }) {
  const { profile, loading: authLoading } = useAuth()
  const { showError, showSuccess } = useToast()
  const isAuthorized = profile?.role === 'admin' || profile?.role === 'business_owner'

  const [homepageUrl, setHomepageUrl] = useState(initial.siteUrl)
  const [products, setProducts] = useState<Product[]>([])
  const [productSearch, setProductSearch] = useState('')
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [cardBusy, setCardBusy] = useState(false)

  const [personName, setPersonName] = useState('')
  const [personRole, setPersonRole] = useState('')
  const [accentColor, setAccentColor] = useState('#6b4c2e')
  const [includeBleed, setIncludeBleed] = useState(true)
  const [showCropMarks, setShowCropMarks] = useState(true)
  const [layout, setLayout] = useState<BusinessCardLayoutId>('classic-light')
  const [storeName, setStoreName] = useState(initial.storeName)
  const [tagline, setTagline] = useState(initial.tagline || STORE_TAGLINE)
  const [phone, setPhone] = useState(initial.phone || DEFAULT_CONTACT.phone)
  const [email, setEmail] = useState(initial.email || DEFAULT_CONTACT.email)
  const [address, setAddress] = useState(initial.address || DEFAULT_CONTACT.address)
  const [website, setWebsite] = useState(initial.siteUrl)

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase()
    if (!q) return products
    return products.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q),
    )
  }, [products, productSearch])

  const loadProducts = useCallback(async () => {
    if (!isAuthorized) return
    setLoadingProducts(true)
    try {
      const response: unknown = await ecommerceApi.products.listForAdmin({
        status: 'active',
        limit: 200,
      })
      const raw =
        (response as { data?: Product[] })?.data ||
        (Array.isArray(response) ? response : (response as { results?: Product[] })?.results) ||
        []
      setProducts(raw.filter((p) => p.slug))
    } catch {
      showError('Could not load products.')
    } finally {
      setLoadingProducts(false)
    }
  }, [isAuthorized, showError])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const cardFields = useCallback(async (): Promise<BusinessCardFields> => {
    const qrDataUrl = await generateQrPngDataUrl(homepageUrl.trim())
    return {
      storeName,
      tagline,
      personName,
      personRole,
      phone,
      email,
      address,
      website: website.trim(),
      accentColor,
      layout,
      includeBleed,
      showCropMarks,
      qrDataUrl,
      logoUrl: initial.logoUrl,
    }
  }, [
    homepageUrl,
    storeName,
    tagline,
    personName,
    personRole,
    phone,
    email,
    address,
    website,
    accentColor,
    layout,
    includeBleed,
    showCropMarks,
    initial.logoUrl,
  ])

  const refreshPreview = useCallback(async () => {
    try {
      const fields = await cardFields()
      const png = await exportBusinessCardPng(fields)
      setPreviewUrl(png)
    } catch (e) {
      setPreviewUrl(null)
      showError(e instanceof Error ? e.message : 'Preview failed.')
    }
  }, [cardFields, showError])

  useEffect(() => {
    if (!isAuthorized) return
    const t = window.setTimeout(() => {
      refreshPreview()
    }, 400)
    return () => window.clearTimeout(t)
  }, [refreshPreview, isAuthorized])

  const handleCardPng = async () => {
    setCardBusy(true)
    try {
      const fields = await cardFields()
      const png = await exportBusinessCardPng(fields)
      downloadDataUrl(png, 'past-and-present-business-card.png')
      showSuccess('Business card PNG downloaded.')
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Export failed.')
    } finally {
      setCardBusy(false)
    }
  }

  const handleCardPdf = async () => {
    setCardBusy(true)
    try {
      const fields = await cardFields()
      const blob = await exportBusinessCardPdf(fields)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'past-and-present-business-card.pdf'
      a.rel = 'noopener'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      showSuccess('Business card PDF downloaded.')
    } catch (e) {
      showError(e instanceof Error ? e.message : 'PDF export failed.')
    } finally {
      setCardBusy(false)
    }
  }

  const previewSize = businessCardExportSize(includeBleed)

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-vintage-primary" />
      </div>
    )
  }

  if (!isAuthorized) {
    return (
      <div className="container-wide py-20 text-center">
        <p className="text-text-muted">Sign in as a store admin to use QR &amp; business cards.</p>
        <Link href="/login" className="btn btn-primary mt-4">
          Sign in
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-vintage-background pb-16">
      <nav className="bg-white border-b border-gray-200 sticky top-[73px] z-30">
        <div className="container-wide py-4 flex flex-wrap items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/inventory" className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold font-playfair">QR &amp; Business Cards</h1>
              <p className="text-xs text-text-muted uppercase tracking-widest font-bold">Store Admin</p>
            </div>
          </div>
          <Link href="/admin/inventory" className="btn btn-secondary btn-sm">
            Inventory
          </Link>
        </div>
      </nav>

      <div className="container-wide py-8 space-y-10">
        <section className="card p-6">
          <h2 className="text-lg font-semibold font-playfair mb-2">Storefront homepage QR</h2>
          <p className="text-sm text-text-muted mb-4">
            Scannable link to your shop homepage. Edit the URL if you are testing on a preview domain.
          </p>
          <input
            className="form-input mb-4 max-w-xl"
            value={homepageUrl}
            onChange={(e) => setHomepageUrl(e.target.value)}
          />
          <QrCodePanel targetUrl={homepageUrl.trim()} fileBasename={homepageQrBasename()} />
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold font-playfair mb-2">Product QR codes</h2>
          <div className="relative max-w-md mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              className="form-input pl-10"
              placeholder="Search products..."
              value={productSearch}
              onChange={(e) => setProductSearch(e.target.value)}
            />
          </div>
          {loadingProducts ? (
            <Loader2 className="w-8 h-8 animate-spin text-vintage-primary" />
          ) : (
            <ul className="space-y-6 max-h-[32rem] overflow-y-auto pr-2">
              {filteredProducts.map((p) => (
                <li key={p.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <p className="font-medium text-text mb-1">{p.name}</p>
                  <QrCodePanel
                    targetUrl={productPublicUrl(String(p.slug))}
                    fileBasename={String(p.slug)}
                    compact
                  />
                </li>
              ))}
              {filteredProducts.length === 0 ? (
                <p className="text-text-muted text-sm">No matching active products.</p>
              ) : null}
            </ul>
          )}
        </section>

        <section className="card p-6">
          <h2 className="text-lg font-semibold font-playfair mb-4">Business card builder</h2>
          <p className="text-sm text-text-muted mb-6">
            Standard SA size 90 × 50 mm. Toggle bleed for print shops that need 3 mm extra and crop marks.
          </p>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="block text-sm font-medium">Layout</label>
              <div className="flex flex-wrap gap-2">
                {LAYOUTS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`px-3 py-1.5 rounded-full text-sm border ${
                      layout === l.id ? 'bg-vintage-primary text-white border-vintage-primary' : 'border-gray-200'
                    }`}
                    onClick={() => setLayout(l.id)}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <input className="form-input" placeholder="Store name" value={storeName} onChange={(e) => setStoreName(e.target.value)} />
              <input className="form-input" placeholder="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} />
              <input className="form-input" placeholder="Your name (optional)" value={personName} onChange={(e) => setPersonName(e.target.value)} />
              <input className="form-input" placeholder="Role (optional)" value={personRole} onChange={(e) => setPersonRole(e.target.value)} />
              <input className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <input className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} />
              <input className="form-input" value={website} onChange={(e) => setWebsite(e.target.value)} />
              <div className="flex items-center gap-2">
                <label className="text-sm">Accent colour</label>
                <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={includeBleed} onChange={(e) => setIncludeBleed(e.target.checked)} />
                Include 3 mm print bleed (96 × 56 mm)
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={showCropMarks}
                  onChange={(e) => setShowCropMarks(e.target.checked)}
                  disabled={!includeBleed}
                />
                Show crop marks
              </label>
              <div className="flex flex-wrap gap-2 pt-2">
                <button type="button" className="btn btn-primary" disabled={cardBusy} onClick={handleCardPng}>
                  Download print-ready PNG
                </button>
                <button type="button" className="btn btn-secondary" disabled={cardBusy} onClick={handleCardPdf}>
                  Download print-ready PDF
                </button>
              </div>
              <p className="text-xs text-text-muted">
                Export size: {previewSize.widthMm} × {previewSize.heightMm} mm ({previewSize.widthPx} ×{' '}
                {previewSize.heightPx} px at 300 DPI)
              </p>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Preview</p>
              <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 flex justify-center">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Business card preview"
                    className="max-w-full h-auto shadow-md"
                    style={{ maxHeight: 280 }}
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-200 animate-pulse rounded" />
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}