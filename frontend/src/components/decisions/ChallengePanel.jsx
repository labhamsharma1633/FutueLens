import Badge from '../ui/Badge.jsx'

export default function ChallengePanel({ challenge }) {
  if (!challenge) return null

  const verdict = challenge.verdict
  const isReconsideration = verdict === 'recommendation_needs_reconsideration'
  const isHolds = verdict === 'recommendation_holds'

  const verdictTone = isReconsideration ? 'warning' : isHolds ? 'success' : 'neutral'
  const verdictTitle = isReconsideration
    ? 'Recommendation Needs Reconsideration'
    : isHolds
    ? 'Recommendation Survives Adversarial Stress-Test'
    : 'Adversarial Stress-Test Pending'

  const verdictDescription = isReconsideration
    ? 'Critical assumptions or severe downside risks were exposed during adversarial simulation. Re-evaluating the plan is strongly recommended before committing.'
    : isHolds
    ? 'The recommendation held up against adversarial challenges, weak assumption tests, and edge-case failure simulations.'
    : 'Analyzing potential vulnerabilities and edge cases.'

  const sections = [
    {
      key: 'counterArguments',
      title: 'Counterarguments',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M4.93 4.93l14.14 14.14" />
        </svg>
      ),
      tone: 'danger',
      subtitle: 'Strongest counter-thesis',
    },
    {
      key: 'weakAssumptions',
      title: 'Fragile Assumptions',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
      tone: 'warning',
      subtitle: 'Unverified premises in recommendation',
    },
    {
      key: 'overlookedRisks',
      title: 'Overlooked Risks',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      tone: 'warning',
      subtitle: 'Secondary blindspots & spillover',
    },
    {
      key: 'whatWouldChangeRecommendation',
      title: 'Invalidating Conditions',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
      ),
      tone: 'info',
      subtitle: 'Metrics or signals that flip this decision',
    },
  ]

  return (
    <section className={`break-panel ${isReconsideration ? 'break-panel-warn' : 'break-panel-holds'}`}>
      {/* Section Header */}
      <div className="break-head">
        <div>
          <div className="row row-gap-2">
            <span className="break-eyebrow">
              <span className="break-pulse-dot" aria-hidden="true" />
              Adversarial Stress Test
            </span>
            <span className="text-muted" style={{ fontSize: 12 }}>“Break My Decision” Engine</span>
          </div>
          <h2 className="break-title">Adversarial Challenge & Assumption Audit</h2>
          <p className="break-sub">
            FutureLens deliberately attacks the recommendation to reveal hidden failure modes before execution.
          </p>
        </div>

        {/* Verdict Banner */}
        <div className={`verdict-pill verdict-pill-${verdictTone}`}>
          <div className="verdict-icon-dot" />
          <div>
            <div className="verdict-pill-title">{verdictTitle}</div>
            <div className="verdict-pill-sub">{verdictDescription}</div>
          </div>
        </div>
      </div>

      {/* 4 Quadrants Grid */}
      <div className="break-grid">
        {sections.map(({ key, title, subtitle, icon, tone }) => {
          const items = Array.isArray(challenge[key]) ? challenge[key] : []
          return (
            <div key={key} className={`break-quadrant break-quadrant-${tone}`}>
              <div className="break-quadrant-header">
                <div className="row row-gap-2">
                  <span className={`break-q-icon icon-${tone}`}>{icon}</span>
                  <div>
                    <h3 className="break-q-title">{title}</h3>
                    <span className="break-q-subtitle">{subtitle}</span>
                  </div>
                </div>
                <Badge tone={tone} size="sm">
                  {items.length}
                </Badge>
              </div>

              {items.length === 0 ? (
                <div className="break-empty">No critical items detected.</div>
              ) : (
                <ul className="break-list">
                  {items.map((item, idx) => (
                    <li key={idx} className={`break-item break-item-${tone}`}>
                      <span className="break-bullet" aria-hidden="true" />
                      <span className="break-text">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>

      {/* Checklist Footer Banner */}
      <div className="break-footer-banner">
        <div className="row row-gap-3">
          <div className="break-shield-icon" aria-hidden="true">🛡️</div>
          <div>
            <strong className="break-footer-title">Stress-Testing Principle:</strong>
            <span className="break-footer-desc">
              {' '}A robust decision is not one without risks, but one where assumptions have been explicitly challenged and failure modes mapped in advance.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
