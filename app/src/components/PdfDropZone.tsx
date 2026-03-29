import { useCallback, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

// Use CDN worker to avoid bundling the large worker file
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

interface Props {
  onExtracted: (text: string, fileName: string) => void
  disabled?: boolean
}

export default function PdfDropZone({ onExtracted, disabled }: Props) {
  const [isDragging, setIsDragging] = useState(false)
  const [isExtracting, setIsExtracting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const extractText = useCallback(async (file: File) => {
    if (!file.name.endsWith('.pdf')) {
      setError('Please upload a PDF file.')
      return
    }
    setIsExtracting(true)
    setError(null)
    try {
      const buffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise
      const pages: string[] = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const content = await page.getTextContent()
        const text = content.items
          .filter((item) => 'str' in item)
          .map((item) => (item as { str: string }).str)
          .join(' ')
        pages.push(text)
      }
      const fullText = pages.join('\n\n')
      if (fullText.trim().length < 50) {
        setError('Could not extract text from this PDF. It may be scanned or image-based.')
        return
      }
      onExtracted(fullText, file.name)
    } catch (err) {
      setError('Failed to read PDF. Please try a different file.')
      console.error(err)
    } finally {
      setIsExtracting(false)
    }
  }, [onExtracted])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (disabled || isExtracting) return
      const file = e.dataTransfer.files[0]
      if (file) extractText(file)
    },
    [disabled, isExtracting, extractText],
  )

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) extractText(file)
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-2xl p-16 text-center transition-all
        ${isDragging ? 'border-gov-teal bg-gov-teal/5' : 'border-slate-300 bg-white hover:border-gov-teal/50'}
        ${disabled || isExtracting ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
      `}
    >
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileInput}
        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
        disabled={disabled || isExtracting}
      />

      {isExtracting ? (
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-gov-teal border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-medium">Extracting text from PDF...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isDragging ? 'bg-gov-teal/20' : 'bg-slate-100'}`}>
            <svg className={`w-8 h-8 ${isDragging ? 'text-gov-teal' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <p className="text-slate-700 font-semibold text-lg">
              {isDragging ? 'Drop it here' : 'Drop your challenge document'}
            </p>
            <p className="text-slate-400 text-sm mt-1">
              PDF — project challenge, ITT, business case, or SOR
            </p>
          </div>
          <span className="text-xs text-slate-400 mt-2">or click to browse</span>
        </div>
      )}

      {error && (
        <p className="mt-4 text-red-600 text-sm font-medium">{error}</p>
      )}
    </div>
  )
}
