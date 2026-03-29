import type { ProjectProfile } from '../../lib/types'

const DOMAIN_COLOURS: Record<string, string> = {
  CLEAR: 'bg-green-100 text-green-800',
  COMPLICATED: 'bg-blue-100 text-blue-800',
  COMPLEX: 'bg-amber-100 text-amber-800',
  CHAOTIC: 'bg-red-100 text-red-800',
}

interface Props { profile: ProjectProfile }

export default function ProjectHeader({ profile }: Props) {
  return (
    <div className="bg-gov-navy rounded-2xl p-6 text-white">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DOMAIN_COLOURS[profile.domain] || 'bg-slate-100 text-slate-700'}`}>
              {profile.domain}
            </span>
            <span className="text-white/50 text-xs">{profile.category}</span>
          </div>
          <h1 className="text-2xl font-bold mb-1">{profile.name}</h1>
          <p className="text-white/60 text-sm">{profile.department} &middot; SRO: {profile.sro}</p>
        </div>
        <div className="text-right text-sm text-white/50 flex-shrink-0">
          <div>£{profile.whole_life_cost_m}M WLC</div>
          <div className="text-xs mt-1">{profile.start_date} – {profile.end_date}</div>
        </div>
      </div>

      {profile.summary && (
        <p className="mt-4 text-white/70 text-sm leading-relaxed border-t border-white/10 pt-4">
          {profile.summary}
        </p>
      )}

      {profile.key_risks?.length > 0 && (
        <div className="mt-4">
          <div className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-2">Key risks identified</div>
          <div className="flex flex-wrap gap-2">
            {profile.key_risks.map((risk, i) => (
              <span key={i} className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">
                {risk}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
