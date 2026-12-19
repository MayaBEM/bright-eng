// Drop-in replacement for the library's PdfPages component (same props: { url }).
// It shows the PDF with real zoom (pinch, Ctrl/Cmd + wheel, + / -, Fit width / Whole page),
// the page number with previous / next, and page boxes the screen pen (/bem-ink.js v8) sticks ink to.
//
// Needs: src/lib/bem-pdf.js (the file next to this one) and pdfjs-dist (already used by the old PdfPages).
// Keep the old file's translation hook: replace `useT` below with the hook the old file used for t('material.noPreview').
import { useEffect, useRef, useState } from 'react'
import * as pdfjs from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import '../lib/bem-pdf.js' // defines window.BemPdf
import { useTranslation as useT } from 'react-i18next' // <- change to the old file's hook if different

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

export function PdfPages({ url }) {
  const { t } = useT()
  const host = useRef(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let stop = false
    let viewer = null
    const task = pdfjs.getDocument({ url })
    setFailed(false)
    setReady(false)
    task.promise
      .then(async (pdf) => {
        if (stop || !host.current) return
        viewer = window.BemPdf.createPdfViewer({ container: host.current, pdf })
        await viewer.ready
        if (!stop) setReady(true)
      })
      .catch(() => { if (!stop) setFailed(true) })
    return () => {
      stop = true
      viewer?.destroy()
      task.destroy()
    }
  }, [url])

  if (failed) {
    return (
      <div className="flex size-full flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="max-w-xs text-sm text-muted">{t('material.noPreview')}</p>
      </div>
    )
  }
  return (
    <div className="relative size-full">
      {!ready && <p className="absolute inset-x-0 top-0 py-10 text-center text-sm text-muted">…</p>}
      <div ref={host} className="size-full" />
    </div>
  )
}
