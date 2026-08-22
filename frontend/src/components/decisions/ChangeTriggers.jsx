export default function ChangeTriggers({ items }) {
  const list = Array.isArray(items) ? items.filter(Boolean) : []

  return (
    <section className="triggers-panel">
      <div className="triggers-header">
        <div className="row row-gap-2">
          <span className="triggers-badge">
            <span className="triggers-dot" aria-hidden="true" />
            Decision Triggers
          </span>
          <span className="text-muted" style={{ fontSize: 12 }}>Continuous Monitoring</span>
        </div>
        <h2 className="triggers-title">What Would Invalidate or Pivot This Recommendation?</h2>
        <p className="triggers-sub">
          FutureLens identifies sensitive variables and assumptions. If any of these conditions occur, the decision should be automatically revisited.
        </p>
      </div>

      {list.length === 0 ? (
        <div className="triggers-empty">No critical triggers or reversal conditions identified.</div>
      ) : (
        <div className="triggers-list">
          {list.map((it, i) => (
            <div key={i} className="trigger-row">
              <div className="trigger-num">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="trigger-content">
                <div className="trigger-condition-tag">TRIGGER CONDITION</div>
                <div className="trigger-text">
                  If <strong className="trigger-condition-highlight">{stripIfPrefix(it)}</strong>
                </div>
                <div className="trigger-action-hint">
                  ↳ Recommended Action: Re-run simulation with new parameters
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function stripIfPrefix(text) {
  const t = String(text).trim()
  if (/^if\s+/i.test(t)) return t.replace(/^if\s+/i, '')
  return t
}
