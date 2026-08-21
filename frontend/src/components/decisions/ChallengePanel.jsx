import Badge from '../ui/Badge.jsx'

const SECTION_DEFS = [
  { key: 'counterArguments', title: 'Counterarguments', tone: 'danger' },
  { key: 'weakAssumptions', title: 'Weak Assumptions', tone: 'warning' },
  { key: 'overlookedRisks', title: 'Overlooked Risks', tone: 'warning' },
  { key: 'whatWouldChangeRecommendation', title: 'What Would Change This', tone: 'info' },
]

export default function ChallengePanel({ challenge }) {
  if (!challenge) return null
  const verdict = challenge.verdict
  const verdictTone =
    verdict === 'recommendation_needs_reconsideration' ? 'warning' :
    verdict === 'recommendation_holds' ? 'success' : 'neutral'
  const verdictLabel =
    verdict === 'recommendation_needs_reconsideration' ? 'Recommendation needs reconsideration' :
    verdict === 'recommendation_holds' ? 'Recommendation survives stress test' :
    'Stress test pending'

  return (
    <section
      className="card"
      style={{
        background:
          'linear-gradient(180deg, rgba(251,191,36,0.06), rgba(248,113,113,0.04)), var(--bg-elev)',
        borderColor: 'var(--warning-border)',
      }}
    >
      <header className="row row-between" style={{ marginBottom: 8 }}>
        <div className="stack-2">
          <span className="section-title" style={{ color: 'var(--warning)' }}>Adversarial Review</span>
          <h2 style={{ fontSize: 22 }}>Break My Decision</h2>
          <p className="dim" style={{ fontSize: 14, maxWidth: 640 }}>
            Before you act, let’s try to prove this recommendation wrong.
          </p>
        </div>
        <Badge tone={verdictTone}>{verdictLabel}</Badge>
      </header>

      <div className="divider" />

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        }}
      >
        {SECTION_DEFS.map(({ key, title, tone }) => {
          const items = Array.isArray(challenge[key]) ? challenge[key] : []
          return (
            <div key={key} className="card card-soft" style={{ padding: 16 }}>
              <div className="row row-gap-2" style={{ marginBottom: 10 }}>
                <Badge tone={tone}>{title}</Badge>
                <span className="muted" style={{ fontSize: 12 }}>{items.length}</span>
              </div>
              {items.length === 0 ? (
                <p className="muted" style={{ fontSize: 13 }}>None identified.</p>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="stack-3">
                  {items.map((it, i) => (
                    <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <span
                        aria-hidden
                        style={{
                          width: 6, height: 6, borderRadius: '50%',
                          background: 'var(--warning)', marginTop: 8, flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 13, color: 'var(--text)' }}>{it}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>

      <div
        className="card"
        style={{
          marginTop: 16,
          background: 'rgba(0,0,0,0.25)',
          borderColor: 'var(--border-strong)',
          padding: 16,
        }}
      >
        <strong style={{ color: 'var(--text-h)' }}>Don’t just accept the recommendation.</strong>
        <p className="dim" style={{ marginTop: 4, fontSize: 13 }}>
          Understand what could make it wrong. Use the items above as a checklist before you commit.
        </p>
      </div>
    </section>
  )
}
