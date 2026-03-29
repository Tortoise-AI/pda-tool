import { useEffect, useState } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { fetchAllDashboardData, type DashboardData } from '../lib/api'
import type { ProjectProfile } from '../lib/types'
import ProjectHeader from '../components/dashboard/ProjectHeader'
import KeyMetricsRow from '../components/dashboard/KeyMetricsRow'
import ARMMGauge from '../components/dashboard/ARMMGauge'
import P1P12Grid from '../components/dashboard/P1P12Grid'
import ComplianceTrendChart from '../components/dashboard/ComplianceTrendChart'
import DomainClassificationCard from '../components/dashboard/DomainClassificationCard'
import RiskIndicators from '../components/dashboard/RiskIndicators'

function PanelSkeleton() {
  return <div className="bg-white rounded-2xl border border-slate-200 h-48 animate-pulse" />
}

export default function DashboardPage() {
  const { projectId } = useParams<{ projectId: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const profile = location.state?.profile as ProjectProfile | undefined

  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retries, setRetries] = useState(0)

  useEffect(() => {
    if (!projectId) return

    let cancelled = false
    const load = async () => {
      try {
        const result = await fetchAllDashboardData(projectId)
        if (!cancelled) {
          setData(result)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          if (retries < 3) {
            // Data might still be generating — retry after 2s
            setTimeout(() => setRetries((r) => r + 1), 2000)
          } else {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard data')
            setLoading(false)
          }
        }
      }
    }

    load()
    return () => { cancelled = true }
  }, [projectId, retries])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-gov-teal rounded-sm" />
          <span className="text-gov-navy font-semibold text-sm tracking-wide uppercase">PDA Platform</span>
          {projectId && (
            <span className="text-slate-400 text-sm ml-2 font-mono">{projectId}</span>
          )}
        </div>
        <button onClick={() => navigate('/analyse')} className="text-slate-400 hover:text-slate-600 text-sm">
          Analyse another
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Project header (from Claude state — always available) */}
        {profile && <ProjectHeader profile={profile} />}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-red-700 text-sm">
            <strong>Could not load some dashboard data:</strong> {error}
          </div>
        )}

        {loading ? (
          <>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => <PanelSkeleton key={i} />)}
            </div>
            <div className="grid grid-cols-2 gap-6">
              <PanelSkeleton />
              <PanelSkeleton />
            </div>
            <PanelSkeleton />
            <div className="grid grid-cols-2 gap-6">
              <PanelSkeleton />
              <PanelSkeleton />
            </div>
            {retries > 0 && (
              <p className="text-slate-400 text-xs text-center">
                Data still generating... retrying ({retries}/3)
              </p>
            )}
          </>
        ) : data ? (
          <>
            <KeyMetricsRow data={data.summary} />

            <div className="grid grid-cols-2 gap-6">
              <ARMMGauge data={data.armm} />
              <P1P12Grid summary={data.summary} armm={data.armm} workflows={data.workflows} />
            </div>

            <ComplianceTrendChart data={data.compliance} />

            <div className="grid grid-cols-2 gap-6">
              {data.domain && <DomainClassificationCard data={data.domain} />}
              {data.assumptions && <RiskIndicators data={data.assumptions} />}
            </div>
          </>
        ) : null}
      </main>
    </div>
  )
}
