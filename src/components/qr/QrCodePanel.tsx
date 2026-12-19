'use client'

import { useEffect, useState } from 'react'
import {
  copyTextToClipboard,
  downloadDataUrl,
  downloadTextFile,
  generateQrPngDataUrl,
  generateQrSvgString,
} from '@/lib/qr/generate-qr'
import { qrPngFilename, qrSvgFilename } from '@/lib/qr/constants'
import { useToast } from '@/contexts/ToastContext'

type QrCodePanelProps = {
  targetUrl: string
  fileBasename: string
  compact?: boolean
}

export default function QrCodePanel({ targetUrl, fileBasename, compact }: QrCodePanelProps) {
  const [pngPreview, setPngPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const { showSuccess, showError } = useToast()

  useEffect(() => {
    let cancelled = false
    setError(null)
    setPngPreview(null)
    generateQrPngDataUrl(targetUrl)
      .then((url) => {
        if (!cancelled) setPngPreview(url)
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Could not generate QR code.')
      })
    return () => {
      cancelled = true
    }
  }, [targetUrl])

  const handlePng = async () => {
    setBusy(true)
    try {
      const url = await generateQrPngDataUrl(targetUrl)
      downloadDataUrl(url, qrPngFilename(fileBasename))
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Download failed.')
    } finally {
      setBusy(false)
    }
  }

  const handleSvg = async () => {
    setBusy(true)
    try {
      const svg = await generateQrSvgString(targetUrl)
      downloadTextFile(svg, qrSvgFilename(fileBasename), 'image/svg+xml')
    } catch (e) {
      showError(e instanceof Error ? e.message : 'Download failed.')
    } finally {
      setBusy(false)
    }
  }

  const handleCopy = async () => {
    try {
      await copyTextToClipboard(targetUrl)
      showSuccess('Link copied.')
    } catch {
      showError('Could not copy link.')
    }
  }

  if (error) {
    return <p className="text-sm text-red-600">{error}</p>
  }

  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="flex flex-col sm:flex-row gap-4 items-start">
        <div className="rounded-lg border border-gray-200 bg-white p-3 shrink-0">
          {pngPreview ? (
            <img
              src={pngPreview}
              alt={`QR code for ${targetUrl}`}
              className={compact ? 'w-32 h-32' : 'w-40 h-40'}
            />
          ) : (
            <div className={compact ? 'w-32 h-32 bg-gray-100 animate-pulse' : 'w-40 h-40 bg-gray-100 animate-pulse'} />
          )}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <p className="text-xs text-text-muted break-all">{targetUrl}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-secondary text-sm" disabled={busy} onClick={handlePng}>
              Download PNG
            </button>
            <button type="button" className="btn btn-secondary text-sm" disabled={busy} onClick={handleSvg}>
              Download SVG
            </button>
            <button type="button" className="btn btn-secondary text-sm" onClick={handleCopy}>
              Copy link
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}