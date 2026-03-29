import type { DomainClassification } from '../../lib/types'

const DOMAIN_CONFIG: Record<string, { colour: string; bg: string; desc: string }> = {
  CLEAR:       { colour: '#16a34a', bg: '#f0fdf4', desc: 'Well-understood, repeatable delivery. Standard assurance cadence.' },
  COMPLICATED: { colour: '#1d4ed8', bg: '#eff6ff', desc: 'Expert knowledge required. Multiple workstreams with manageable uncertainty.' },
  COMPLEX:     { colour: '#d97706', bg: '#fffbeb', desc: 'High uncertainty, emergent requirements. Adaptive delivery needed.' },
  CHAOTIC:     { colour: '#dc2626', bg: '#fef2f2', desc: 'Crisis conditions. Immediate action required across all dimensions.' },
}

interface Props { data: DomainClassification }

export default function DomainClassificationCard({ data }: Props) {
  const cfg = DOMAIN_CONFIG[data.domain] ?? DOMAIN_CONFIG['COMPLICATED']
  const dims = data.dimension_scores ?? {}

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Domain Classification</h3>
        <span className="text-xs text-slate-400">P10</span>
      </div>

      <div
        className="rounded-xl px-4 py-3 mb-4"
        style={{ background: cfg.bg, border: `1px solid ${cfg.colour}30` }}
      >
        <div className="font-bold text-lg" style={{ color: cfg.colour }}>{data.domain}</div>
        <div className="text-xs text-slate-600 mt-1">{cfg.desc}</div>
        <div className="text-xs text-slate-400 mt-1">
          Composite score: <span className="font-semibold">{(data.composite_score * 100).toFixed(0)}%</span>
        </div>
      </div>

      {Object.entries(dims).length > 0 && (
        <div className="space-y-2">
          {Object.entries(dims).map(([dim, score]) => (
            <div key={dim} className="flex items-center gap-2">
              <div className="text-xs text-slate-500 w-32 truncate capitalize">
                {dim.replace(/_/g, ' ')}
              </div>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(score as number) * 100}%`, background: cfg.colour }}
                />
              </div>
              <div className="text-xs text-slate-500 w-8 text-right">
                {((score as number) * 100).toFixed(0)}%
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
