import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `You are a senior government project delivery assurance analyst.
Your job is to read a government project challenge document and produce a structured project profile
that maps to the PDA Platform assurance framework.

The PDA Platform uses these core concepts:
- P1–P12 assurance modules covering: artefact currency, compliance, actions, confidence divergence,
  scheduling, governance overrides, lessons learned, overhead, workflows, domain classification,
  assumption drift, and ARMM (Agent Readiness Maturity Model)
- Complexity domains: CLEAR (well-understood, repeatable), COMPLICATED (expert knowledge required),
  COMPLEX (emergent, adaptive), CHAOTIC (crisis, immediate action needed)
- ARMM: 4 dimensions (Technical Controls, Operational Resilience, Governance & Accountability,
  Capability & Culture), levels 0–4 (Experimenting to Mission-Critical), 251 criteria, weakest-link scoring

Return ONLY valid JSON matching this exact schema (no markdown, no explanation):
{
  "name": "string — concise project name extracted or inferred from the document",
  "department": "string — UK government department or agency",
  "category": "string — one of: ICT, Digital, Transformation, Infrastructure, Property, AI/ICT",
  "sro": "string — Senior Responsible Owner name if mentioned, otherwise 'Programme Director'",
  "start_date": "string — YYYY-MM-DD, today's date if not specified",
  "end_date": "string — YYYY-MM-DD, infer from timeline clues or default to 2 years from today",
  "whole_life_cost_m": "number — whole life cost in GBP millions, infer from budget clues or default to 10.0",
  "domain": "string — CLEAR | COMPLICATED | COMPLEX | CHAOTIC based on complexity signals in the document",
  "technical_complexity": "number — 0.0 to 1.0, how technically novel/difficult",
  "stakeholder_complexity": "number — 0.0 to 1.0, how many/diverse the stakeholders",
  "requirement_clarity": "number — 0.0 to 1.0, how well-defined the requirements are (high = clear)",
  "delivery_track_record": "number — 0.0 to 1.0, inferred delivery confidence (high = strong track record)",
  "organisational_change": "number — 0.0 to 1.0, how much organisational change is implied",
  "regulatory_exposure": "number — 0.0 to 1.0, regulatory/compliance risk",
  "dependency_count": "number — 0.0 to 1.0, level of external dependencies",
  "summary": "string — 2–3 sentence executive summary of what this project is and its key challenge",
  "key_risks": ["string", "string", "string"] — 3–5 key risks identified in the document
}

Domain selection guide:
- CLEAR: standard delivery, known technology, clear requirements, strong precedent
- COMPLICATED: requires expert knowledge, multiple workstreams, some uncertainty
- COMPLEX: high uncertainty, many interdependencies, adaptive delivery needed
- CHAOTIC: crisis conditions, immediate action required, unclear direction

Be analytical and precise. Extract real values where stated; infer where not stated.`

export default async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  try {
    const { pdfText } = await req.json()
    if (!pdfText || typeof pdfText !== 'string') {
      return new Response(JSON.stringify({ error: 'pdfText is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // Truncate to ~12k chars to stay within token limits and keep cost low
    const truncated = pdfText.slice(0, 12000)

    const message = await client.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Analyse this government project challenge document and return the project profile JSON:\n\n${truncated}`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''

    // Parse the JSON response (Claude should return only JSON)
    let profile
    try {
      profile = JSON.parse(text)
    } catch {
      // Try to extract JSON from within the response
      const match = text.match(/\{[\s\S]*\}/)
      if (!match) throw new Error('Claude did not return valid JSON')
      profile = JSON.parse(match[0])
    }

    return new Response(JSON.stringify(profile), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}

export const config = { path: '/api/analyse' }
