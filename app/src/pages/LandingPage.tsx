import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gov-navy flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-8 py-4 flex items-center gap-3">
        <div className="w-2 h-8 bg-gov-teal rounded-sm" />
        <span className="text-white font-semibold text-sm tracking-wide uppercase">
          PDA Platform
        </span>
        <span className="text-white/30 text-sm ml-2">by TortoiseAI</span>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-gov-teal/20 text-gov-teal text-xs font-semibold px-3 py-1.5 rounded-full mb-6 tracking-wider uppercase">
            AI-Powered Assurance
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Instant project{' '}
            <span className="text-gov-teal">assurance</span>{' '}
            from any challenge document
          </h1>

          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Drop a government project challenge, ITT, or business case. Claude analyses it
            against the full PDA assurance framework and generates a live dashboard in seconds.
          </p>

          <button
            onClick={() => navigate('/analyse')}
            className="inline-flex items-center gap-3 bg-gov-teal hover:bg-teal-500 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Analyse your project
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Feature grid */}
        <div className="mt-20 grid grid-cols-3 gap-6 max-w-3xl w-full">
          {[
            {
              icon: '📋',
              title: 'ARMM Assessment',
              desc: '251 criteria across 4 dimensions — Technical, Operational, Governance, Culture',
            },
            {
              icon: '📈',
              title: 'Compliance Trend',
              desc: '12 months of NISTA compliance history generated from your project profile',
            },
            {
              icon: '⚠️',
              title: 'Risk Signals',
              desc: 'Assumption drift, divergence signals, and open actions prioritised by severity',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-white/5 border border-white/10 rounded-xl p-5 text-left"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
              <div className="text-white/50 text-xs leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-white/10 px-8 py-4 text-center text-white/30 text-xs">
        Built on the open-source PDA Platform framework &middot;{' '}
        <a href="https://github.com/antnewman/pda-platform" className="underline hover:text-white/60">
          github.com/antnewman/pda-platform
        </a>
      </footer>
    </div>
  )
}
