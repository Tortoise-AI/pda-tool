import type { AssumptionHealth } from '../../lib/types'

const STATUS_COLOURS: Record<string, string> = {
  BREACHED: 'bg-red-100 text-red-700',
  WARNING:  'bg-amber-100 text-amber-700',
  HEALTHY:  'bg-green-100 text-green-700',
  STALE:    'bg-slate-100 text-slate-600',
}

interface Props { data: AssumptionHealth }

export default function RiskIndicators({ data }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Assumption Health</h3>
        <span className="text-xs text-slate-400">P11</span>
      </div>

      {/* Summary tiles */}
      <div className="grid grid-cols-4 gap-2 mb-5">
        {[
          { label: 'Healthy',  value: data.healthy,  colour: '#16a34a' },
          { label: 'Warning',  value: data.warning,  colour: '#d97706' },
          { label: 'Breached', value: data.breached, colour: '#dc2626' },
          { label: 'Stale',    value: data.stale,    colour: '#64748b' },
        ].map((t) => (
          <div key={t.label} className="text-center p-2 bg-slate-50 rounded-xl">
            <div className="text-xl font-bold" style={{ color: t.colour }}>{t.value ?? 0}</div>
            <div className="text-xs text-slate-400">{t.label}</div>
          </div>
        ))}
      </div>

      {/* Top drifting */}
      {data.top_drifting?.length > 0 && (
        <div>
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Top drifting assumptions
          </div>
          <div className="space-y-2">
            {data.top_drifting.slice(0, 3).map((a) => (
              <div key={a.id} className="flex items-start gap-2">
                <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLOURS[a.status] ?? 'bg-slate-100 text-slate-600'}`}>
                  {a.status}
                </span>
                <span className="text-xs text-slate-600 leading-relaxed">{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(!data.top_drifting || data.top_drifting.length === 0) && (
        <p className="text-xs text-slate-400">No drifting assumptions detected.</p>
      )}
    </div>
  )
}
