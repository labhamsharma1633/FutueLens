import Badge from '../ui/Badge.jsx'

export default function RiskList({ risks }) {
  const items = Array.isArray(risks) ? risks.filter(Boolean) : []

  return (
    <section className="rt-card rt-card-risk">
      <div className="rt-head">
        <div className="row row-gap-2">
          <span className="rt-icon-badge rt-icon-danger" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </span>
          <h3 className="rt-title">Residual Risks</h3>
        </div>
        <Badge tone="danger" size="sm">
          {items.length} Flagged
        </Badge>
      </div>

      <p className="rt-desc">Known downside exposures associated with the recommended path.</p>

      {items.length === 0 ? (
        <div className="rt-empty">No critical residual risks identified.</div>
      ) : (
        <ul className="rt-list">
          {items.map((r, i) => (
            <li key={i} className="rt-item rt-item-risk">
              <span className="rt-bullet rt-bullet-risk" aria-hidden="true" />
              <span className="rt-text">{r}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
