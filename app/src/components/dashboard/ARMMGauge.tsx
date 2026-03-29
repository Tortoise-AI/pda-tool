import type { ARMMReport } from '../../lib/types'

const LEVEL_COLOURS = ['#dc2626', '#d97706', '#ca8a04', '#16a34a', '#0d9488']
const LEVEL_LABELS = ['Experimenting', 'Supervised', 'Reliable', 'Resilient', 'Mission-Critical']

interface Props { data: ARMMReport }

export default function ARMMGauge({ data }: Props) {
  const colour = LEVEL_COLOURS[data.overall_level] ?? '#64748b'
  const pct = data.overall_score_pct ?? 0
  // SVG arc gauge: 0–180 degrees for level 0–4
  const angle = (data.overall_level / 4) * 180
  const r = 70
  const cx = 100
  const cy = 90
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const x = cx + r * Math.cos(toRad(180 - angle))
  const y = cy - r * Math.sin(toRad(180 - angle))

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">ARMM Maturity</h3>
        <span className="text-xs text-slate-400">Agent Readiness</span>
      </div>

      {/* Gauge */}
      <div className="flex flex-col items-center">
        <svg width="200" height="110" viewBox="0 0 200 110">
          {/* Background arc */}
          <path
            d="M 30 90 A 70 70 0 0 1 170 90"
            fill="none" stroke="#e2e8f0" strokeWidth="12" strokeLinecap="round"
          />
          {/* Coloured arc */}
          {angle > 0 && (
            <path
              d={`M 30 90 A 70 70 0 0 1 ${x} ${y}`}
              fill="none" stroke={colour} strokeWidth="12" strokeLinecap="round"
            />
          )}
          {/* Needle dot */}
          <circle cx={x} cy={y} r="6" fill={colour} />
          {/* Level text */}
          <text x="100" y="78" textAnchor="middle" fontSize="28" fontWeight="700" fill={colour}>
            {data.overall_level}
          </text>
          <text x="100" y="96" textAnchor="middle" fontSize="10" fill="#64748b">
            {LEVEL_LABELS[data.overall_level]}
          </text>
        </svg>

        {/* Criteria progress */}
        <div className="w-full mt-2">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Criteria met</span>
            <span>{data.criteria_met} / {data.criteria_total} ({pct.toFixed(0)}%)</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, background: colour }}
            />
          </div>
        </div>

        {data.blocking_dimension && (
          <div className="mt-3 w-full bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-xs text-amber-800">
            Blocked by: <span className="font-semibold">{data.blocking_dimension}</span>
          </div>
        )}
      </div>

      {/* Dimension breakdown */}
      {data.dimension_breakdown?.length > 0 && (
        <div className="mt-4 space-y-2">
          {data.dimension_breakdown.map((dim) => (
            <div key={dim.dimension} className="flex items-center gap-2">
              <div className="text-xs text-slate-500 w-24 truncate">{dim.dimension_label || dim.dimension}</div>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${dim.score_pct}%`,
                    background: LEVEL_COLOURS[dim.level] ?? '#64748b',
                  }}
                />
              </div>
              <div className="text-xs font-medium w-4 text-slate-600">{dim.level}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
