import type { ProjectSummary, ARMMReport, WorkflowHistory } from '../../lib/types'

interface Props {
  summary: ProjectSummary
  armm: ARMMReport
  workflows: WorkflowHistory | null
}

const HEALTH_BG: Record<string, string> = {
  HEALTHY:          'bg-green-50  border-green-200  text-green-700',
  ATTENTION_NEEDED: 'bg-amber-50  border-amber-200  text-amber-700',
  AT_RISK:          'bg-orange-50 border-orange-200 text-orange-700',
  CRITICAL:         'bg-red-50    border-red-200    text-red-700',
}

function scoreToHealth(score: number | null): string {
  if (score == null) return 'ATTENTION_NEEDED'
  if (score >= 80) return 'HEALTHY'
  if (score >= 65) return 'ATTENTION_NEEDED'
  if (score >= 50) return 'AT_RISK'
  return 'CRITICAL'
}

function levelToHealth(level: number): string {
  if (level >= 3) return 'HEALTHY'
  if (level === 2) return 'ATTENTION_NEEDED'
  if (level === 1) return 'AT_RISK'
  return 'CRITICAL'
}

export default function P1P12Grid({ summary, armm, workflows }: Props) {
  const workflowHealth = workflows?.executions?.[workflows.executions.length - 1]?.health ?? 'ATTENTION_NEEDED'
  const complianceHealth = scoreToHealth(summary.latest_score)
  const armmHealth = levelToHealth(armm.overall_level)
  const actionsHealth = summary.open_actions === 0 ? 'HEALTHY' : summary.open_actions <= 2 ? 'ATTENTION_NEEDED' : 'AT_RISK'

  const modules = [
    { code: 'P1',  name: 'Artefact Currency',     health: complianceHealth },
    { code: 'P2',  name: 'Compliance Tracker',     health: complianceHealth },
    { code: 'P3',  name: 'Actions Analyser',       health: actionsHealth },
    { code: 'P4',  name: 'Confidence Divergence',  health: summary.latest_health ?? 'ATTENTION_NEEDED' },
    { code: 'P5',  name: 'Review Scheduler',       health: complianceHealth },
    { code: 'P6',  name: 'Override Logger',        health: 'HEALTHY' },
    { code: 'P7',  name: 'Lessons Learned',        health: 'HEALTHY' },
    { code: 'P8',  name: 'Overhead Optimiser',     health: complianceHealth },
    { code: 'P9',  name: 'Workflow Engine',        health: workflowHealth },
    { code: 'P10', name: 'Domain Classifier',      health: 'HEALTHY' },
    { code: 'P11', name: 'Assumption Drift',       health: summary.latest_health ?? 'ATTENTION_NEEDED' },
    { code: 'P12', name: 'ARMM Assessment',        health: armmHealth },
  ]

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-slate-800">Assurance Modules</h3>
        <span className="text-xs text-slate-400">P1–P12</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {modules.map((m) => (
          <div
            key={m.code}
            className={`rounded-xl border p-2.5 ${HEALTH_BG[m.health] ?? 'bg-slate-50 border-slate-200 text-slate-600'}`}
          >
            <div className="font-bold text-xs">{m.code}</div>
            <div className="text-xs leading-tight mt-0.5 opacity-80">{m.name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
