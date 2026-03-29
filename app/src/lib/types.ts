// Shared types for the PDA hackathon tool

export type Domain = 'CLEAR' | 'COMPLICATED' | 'COMPLEX' | 'CHAOTIC'
export type AppState = 'idle' | 'extracting' | 'analysing' | 'generating' | 'fetching' | 'ready' | 'error'

export interface ProjectProfile {
  project_id?: string
  name: string
  department: string
  category: string
  sro: string
  start_date: string
  end_date: string
  whole_life_cost_m: number
  domain: Domain
  technical_complexity: number
  stakeholder_complexity: number
  requirement_clarity: number
  delivery_track_record: number
  organisational_change: number
  regulatory_exposure: number
  dependency_count: number
  summary: string
  key_risks: string[]
}

export interface CreatedProject {
  project_id: string
  status: string
  domain: Domain
  name: string
}

export interface ProjectSummary {
  project_id: string
  name: string
  department: string
  latest_score: number | null
  trend: 'IMPROVING' | 'STABLE' | 'DEGRADING' | null
  open_actions: number
  latest_health: string | null
  domain: string
}

export interface ARMMReport {
  project_id: string
  overall_level: number
  overall_level_label: string
  overall_score_pct: number
  criteria_met: number
  criteria_total: number
  blocking_dimension: string | null
  maturity_trend: string
  dimension_breakdown: DimensionBreakdown[]
}

export interface DimensionBreakdown {
  dimension: string
  dimension_label: string
  level: number
  level_label: string
  score_pct: number
  is_blocking: boolean
}

export interface ComplianceHistory {
  project_id: string
  history: CompliancePoint[]
}

export interface CompliancePoint {
  timestamp: string
  score: number
  dimension_scores: Record<string, number>
}

export interface DomainClassification {
  project_id: string
  domain: string
  composite_score: number
  dimension_scores: Record<string, number>
  classified_at: string
}

export interface AssumptionHealth {
  project_id: string
  total: number
  breached: number
  warning: number
  healthy: number
  stale: number
  top_drifting: DriftingAssumption[]
}

export interface DriftingAssumption {
  id: string
  text: string
  category: string
  drift_pct: number
  status: string
}

export interface WorkflowHistory {
  project_id: string
  executions: WorkflowExecution[]
}

export interface WorkflowExecution {
  workflow_id: string
  workflow_type: string
  health: string
  started_at: string
  duration_ms: number
}
