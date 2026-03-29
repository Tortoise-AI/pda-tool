import type { ProjectSummary } from '../../lib/types'

const HEALTH_COLOURS: Record<string, string> = {
  HEALTHY: 'text-green-700 bg-green-50',
  ATTENTION_NEEDED: 'text-amber-700 bg-amber-50',
  AT_RISK: 'text-orange-700 bg-orange-50',
  CRITICAL: 'text-red-700 bg-red-50',
}

const TREND_ICONS: Record<string, string> = {
  IMPROVING: '↑',
  STABLE: '→',
  DEGRADING: '↓',
}

const TREND_COLOURS: Record<string, string> = {
  IMPROVING: 'text-green-600',
  STABLE: 'text-slate-500',
  DEGRADING: 'text-red-600',
}

interface Props { data: ProjectSummary }

export default function KeyMetricsRow({ data }: Props) {
  const metrics = [
    {
      label: 'Compliance',
      value: data.latest_score != null ? `${data.latest_score.toFixed(1)}%` : '—',
      sub: data.trend ? (
        <span className={`font-semibold ${TREND_COLOURS[data.trend] ?? ''}`}>
          {TREND_ICONS[data.trend]} {data.trend}
        </span>
      ) : null,
    },
    {
      label: 'Open Actions',
      value: data.open_actions ?? '—',
      sub: data.open_actions > 0
        ? <span className="text-amber-600">Requires attention</span>
        : <span className="text-green-600">All clear</span>,
    },
    {
      label: 'Workflow Health',
      value: data.latest_health
        ? <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${HEALTH_COLOURS[data.latest_health] ?? 'bg-slate-100 text-slate-600'}`}>
            {data.latest_health.replace('_', ' ')}
          </span>
        : '—',
      sub: null,
    },
    {
      label: 'Domain',
      value: data.domain ?? '—',
      sub: null,
    },
  ]

  return (
    <div className="grid grid-cols-4 gap-4">
      {metrics.map((m) => (
        <div key={m.label} className="bg-white rounded-2xl border border-slate-200 p-4">
          <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">{m.label}</div>
          <div className="text-xl font-bold text-slate-800">{m.value}</div>
          {m.sub && <div className="text-xs mt-1">{m.sub}</div>}
        </div>
      ))}
    </div>
  )
}
