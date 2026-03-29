import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PdfDropZone from '../components/PdfDropZone'
import ProcessingScreen from '../components/ProcessingScreen'
import { analyseWithClaude, createProject } from '../lib/api'
import type { AppState, ProjectProfile } from '../lib/types'

export default function AnalysePage() {
  const navigate = useNavigate()
  const [appState, setAppState] = useState<AppState>('idle')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleExtracted = async (text: string, name: string) => {
    setFileName(name)
    setError(null)

    try {
      // Step 1: text extracted (already done by PdfDropZone)
      setAppState('analysing')

      // Step 2: Claude analysis
      const profile: ProjectProfile = await analyseWithClaude(text)

      // Step 3: Create project + generate data on Railway
      setAppState('generating')
      const created = await createProject(profile)

      // Step 4: Navigate to dashboard
      setAppState('fetching')
      navigate(`/dashboard/${created.project_id}`, {
        state: { profile, projectId: created.project_id },
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setAppState('idle')
    }
  }

  if (appState !== 'idle') {
    return (
      <ProcessingScreen
        currentStep={appState as 'analysing' | 'generating' | 'fetching'}
        fileName={fileName}
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-gov-teal rounded-sm" />
          <span className="text-gov-navy font-semibold text-sm tracking-wide uppercase">PDA Platform</span>
        </div>
        <button
          onClick={() => navigate('/')}
          className="text-slate-400 hover:text-slate-600 text-sm"
        >
          ← Back
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl">
          <h2 className="text-2xl font-bold text-gov-navy mb-2 text-center">
            Upload your challenge document
          </h2>
          <p className="text-slate-500 text-sm text-center mb-8">
            Project challenge, ITT, SOR, business case, or any document describing the project
          </p>

          <PdfDropZone onExtracted={handleExtracted} disabled={appState !== 'idle'} />

          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          <p className="mt-6 text-xs text-slate-400 text-center">
            Your document is processed securely and not stored. Results are session-only.
          </p>
        </div>
      </main>
    </div>
  )
}
