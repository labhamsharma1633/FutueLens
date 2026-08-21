import Badge from '../ui/Badge.jsx'

export default function RecommendationCard({ finalInsight, verdict }) {
  if (!finalInsight) {
    return null
  }
  const tone = verdict === 'recommendation_needs_reconsideration' ? 'warning' : 'success'
  const verdictLabel =
    verdict === 'recommendation_needs_reconsideration' ? 'Needs Reconsideration' :
    verdict === 'recommendation_holds' ? 'Recommended' : 'Recommendation'
  return (
    <section className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      <div
        aria-hidden
        style={{
          position: 'absolute', inset: 0,
          background:
            'radial-gradient(500px 220px at 90% 0%, rgba(124,140,255,0.16), transparent 60%),' +
            'radial-gradient(380px 200px at 0% 100%, rgba(167,139,250,0.10), transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative' }}>
        <div className="row row-gap-2" style={{ marginBottom: 12 }}>
          <Badge tone={tone}>{verdictLabel}</Badge>
          <span className="muted" style={{ fontSize: 12 }}>FutureLens recommendation</span>
        </div>
        <h2 style={{ fontSize: 24, lineHeight: 1.25, marginBottom: 12 }}>
          {finalInsight.recommendation || 'No recommendation available.'}
        </h2>
        {finalInsight.reasoning && (
          <p className="dim" style={{ fontSize: 14 }}>{finalInsight.reasoning}</p>
        )}
      </div>
    </section>
  )
}
