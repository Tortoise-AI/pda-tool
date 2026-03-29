import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import type { ComplianceHistory } from '../../lib/types'

interface Props { data: ComplianceHistory }

export default function ComplianceTrendChart({ data }: Props) {
  const chartData = (data.history ?? []).map((point, i) => ({
    month: `M${i + 1}`,
    score: point.score,
  }))

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 mb-4">Compliance Trend</h3>
        <div className="h-40 flex items-center justify-center text-slate-400 text-sm">No data available</div>
      </div>
    )
  }

  const latest = chartData[chartData.length - 1]?.score ?? 0
  const colour = latest >= 80 ? '#16a34a' : latest >= 65 ? '#d97706' : '#dc2626'

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Compliance Trend (NISTA)</h3>
        <span
          className="text-sm font-bold"
          style={{ color: colour }}
        >
          {latest.toFixed(1)}% latest
        </span>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
          <defs>
            <linearGradient id="complianceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={colour} stopOpacity={0.15} />
              <stop offset="95%" stopColor={colour} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
            formatter={(v) => [`${Number(v).toFixed(1)}%`, 'Score']}
          />
          <Area type="monotone" dataKey="score" stroke={colour} strokeWidth={2} fill="url(#complianceGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
