import type {
  ProjectProfile, CreatedProject, ProjectSummary,
  ARMMReport, ComplianceHistory, DomainClassification,
  AssumptionHealth, WorkflowHistory,
} from './types'

const RAILWAY_BASE = import.meta.env.VITE_RAILWAY_API_URL || 'http://localhost:8000'

// ---------------------------------------------------------------------------
// Netlify function calls (via /api/* redirect in netlify.toml)
// ---------------------------------------------------------------------------

export async function analyseWithClaude(pdfText: string): Promise<ProjectProfile> {
  const res = await fetch('/api/analyse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pdfText }),
  })
  if (!res.ok) throw new Error(`Claude analysis failed: ${res.status}`)
  return res.json()
}

export async function createProject(profile: ProjectProfile): Promise<CreatedProject> {
  const res = await fetch('/api/create-project', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  })
  if (!res.ok) throw new Error(`Project creation failed: ${res.status}`)
  return res.json()
}

// ---------------------------------------------------------------------------
// Railway API calls (direct from browser — CORS configured on server)
// ---------------------------------------------------------------------------

async function railwayGet<T>(path: string): Promise<T> {
  const res = await fetch(`${RAILWAY_BASE}${path}`)
  if (!res.ok) throw new Error(`Railway GET ${path} failed: ${res.status}`)
  return res.json()
}

export const fetchSummary = (id: string) =>
  railwayGet<ProjectSummary>(`/api/projects/${id}/summary`)

export const fetchARMM = (id: string) =>
  railwayGet<ARMMReport>(`/api/armm/${id}`)

export const fetchComplianceHistory = (id: string) =>
  railwayGet<ComplianceHistory>(`/api/compliance/${id}/history`)

export const fetchDomainClassification = (id: string) =>
  railwayGet<DomainClassification>(`/api/classifier/${id}/latest`)

export const fetchAssumptionHealth = (id: string) =>
  railwayGet<AssumptionHealth>(`/api/assumptions/${id}/health`)

export const fetchWorkflowHistory = (id: string) =>
  railwayGet<WorkflowHistory>(`/api/workflows/${id}/history`)

// ---------------------------------------------------------------------------
// Parallel dashboard data fetch
// ---------------------------------------------------------------------------

export interface DashboardData {
  summary: ProjectSummary
  armm: ARMMReport
  compliance: ComplianceHistory
  domain: DomainClassification | null
  assumptions: AssumptionHealth | null
  workflows: WorkflowHistory | null
}

export async function fetchAllDashboardData(projectId: string): Promise<DashboardData> {
  const [summary, armm, compliance, domain, assumptions, workflows] = await Promise.allSettled([
    fetchSummary(projectId),
    fetchARMM(projectId),
    fetchComplianceHistory(projectId),
    fetchDomainClassification(projectId),
    fetchAssumptionHealth(projectId),
    fetchWorkflowHistory(projectId),
  ])

  const unwrap = <T>(r: PromiseSettledResult<T>): T | null =>
    r.status === 'fulfilled' ? r.value : null

  // summary and armm are required
  if (summary.status === 'rejected') throw new Error('Could not load project summary')
  if (armm.status === 'rejected') throw new Error('Could not load ARMM data')

  return {
    summary: summary.value,
    armm: armm.value,
    compliance: unwrap(compliance) ?? { project_id: projectId, history: [] },
    domain: unwrap(domain),
    assumptions: unwrap(assumptions),
    workflows: unwrap(workflows),
  }
}
