import Badge from '../ui/Badge.jsx'

export default function RecommendationCard({ finalInsight, verdict, status = 'completed' }) {
  if (!finalInsight) return null

  const isReconsideration = verdict === 'recommendation_needs_reconsideration'
  const verdictTone = isReconsideration ? 'warning' : 'success'
  const verdictLabel = isReconsideration
    ? 'Reconsideration Advised'
    : 'Synthesized Recommendation'

  return (
    <section className={`rec-card-hero ${isReconsideration ? 'rec-card-warning' : 'rec-card-optimal'}`}>
      {/* Background ambient mesh */}
      <div className="rec-ambient-mesh" aria-hidden="true" />

      <div className="rec-content">
        {/* Header Bar */}
        <div className="rec-header-row">
          <div className="row row-gap-2">
            <div className="rec-spark-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 2l2.4 6.8L21 11.2l-5.6 4.4L17.2 22 12 18l-5.2 4 1.8-6.4L3 11.2l6.6-2.4L12 2z" />
              </svg>
            </div>
            <span className="rec-eyebrow">Strategic Intelligence</span>
            <Badge tone={verdictTone} size="sm" pulse>
              {verdictLabel}
            </Badge>
          </div>
          <span className="rec-status-tag">Status: {status}</span>
        </div>

        {/* The Core Recommendation Statement */}
        <h2 className="rec-headline">
          {finalInsight.recommendation || 'Recommendation is being synthesized.'}
        </h2>

        {/* Reasoning */}
        {finalInsight.reasoning && (
          <div className="rec-reasoning-block">
            <div className="rec-section-label">Strategic Rationale</div>
            <p className="rec-reasoning-text">{finalInsight.reasoning}</p>
          </div>
        )}
      </div>
    </section>
  )
}
