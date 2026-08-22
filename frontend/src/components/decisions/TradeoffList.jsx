import Badge from '../ui/Badge.jsx'

export default function TradeoffList({ tradeoffs }) {
  const items = Array.isArray(tradeoffs) ? tradeoffs.filter(Boolean) : []

  return (
    <section className="rt-card rt-card-tradeoff">
      <div className="rt-head">
        <div className="row row-gap-2">
          <span className="rt-icon-badge rt-icon-info" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
            </svg>
          </span>
          <h3 className="rt-title">Key Tradeoffs</h3>
        </div>
        <Badge tone="info" size="sm">
          {items.length} Strategic Shifts
        </Badge>
      </div>

      <p className="rt-desc">Deliberate sacrifices made in exchange for higher leverage or lower risk.</p>

      {items.length === 0 ? (
        <div className="rt-empty">No major tradeoffs identified.</div>
      ) : (
        <ul className="rt-list">
          {items.map((t, i) => (
            <li key={i} className="rt-item rt-item-tradeoff">
              <span className="rt-bullet rt-bullet-tradeoff" aria-hidden="true" />
              <span className="rt-text">{t}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
