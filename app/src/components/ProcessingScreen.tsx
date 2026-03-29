type Step = 'extracting' | 'analysing' | 'generating' | 'fetching'

interface Props {
  currentStep: Step
  fileName: string
}

const STEPS: { key: Step; label: string; sub: string }[] = [
  { key: 'extracting', label: 'Extracting text from PDF', sub: 'Reading document content...' },
  { key: 'analysing', label: 'Analysing with Claude', sub: 'Mapping challenge to the PDA assurance framework...' },
  { key: 'generating', label: 'Generating assurance profile', sub: 'Running P1–P12 pipeline on Railway...' },
  { key: 'fetching', label: 'Building your dashboard', sub: 'Loading ARMM, compliance, and risk data...' },
]

const stepIndex = (step: Step) => STEPS.findIndex((s) => s.key === step)

export default function ProcessingScreen({ currentStep, fileName }: Props) {
  const currentIdx = stepIndex(currentStep)

  return (
    <div className="min-h-screen bg-gov-navy flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-2 h-8 bg-gov-teal rounded-sm" />
          <span className="text-white font-semibold text-sm tracking-wide uppercase">PDA Platform</span>
        </div>

        <h2 className="text-white text-2xl font-bold mb-2">Analysing your document</h2>
        <p className="text-white/50 text-sm mb-8 truncate">{fileName}</p>

        <div className="space-y-4">
          {STEPS.map((step, idx) => {
            const done = idx < currentIdx
            const active = idx === currentIdx
            const pending = idx > currentIdx

            return (
              <div
                key={step.key}
                className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                  active ? 'bg-white/10 border border-white/20' : 'bg-white/5'
                } ${pending ? 'opacity-40' : ''}`}
              >
                {/* Icon */}
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5
                  ${done ? 'bg-gov-teal' : active ? 'bg-white/20' : 'bg-white/10'}
                `}>
                  {done ? (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : active ? (
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <div className="w-2 h-2 bg-white/40 rounded-full" />
                  )}
                </div>

                {/* Text */}
                <div>
                  <div className={`font-semibold text-sm ${active ? 'text-white' : done ? 'text-white/80' : 'text-white/40'}`}>
                    {step.label}
                  </div>
                  {active && (
                    <div className="text-white/50 text-xs mt-0.5">{step.sub}</div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
