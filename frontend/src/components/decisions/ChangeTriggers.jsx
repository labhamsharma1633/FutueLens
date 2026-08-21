export default function ChangeTriggers({ items }) {
  const list = Array.isArray(items) ? items.filter(Boolean) : []
  return (
    <section className="card">
      <span className="section-title" style={{ color: 'var(--accent)' }}>Decision Triggers</span>
      <h2 style={{ fontSize: 20, margin: '6px 0 6px' }}>What would change this recommendation?</h2>
      <p className="dim" style={{ fontSize: 13, marginBottom: 16 }}>
        Information worth monitoring after this analysis.
      </p>
      {list.length === 0 ? (
        <p className="muted" style={{ fontSize: 14 }}>No triggers identified.</p>
      ) : (
        <ol className="stack-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {list.map((it, i) => (
            <li
              key={i}
              style={{
                display: 'flex', gap: 12, alignItems: 'flex-start',
                padding: '14px 16px',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--border)',
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: 'var(--accent-grad)',
                  color: '#07080c',
                  display: 'grid', placeItems: 'center',
                  fontSize: 11, fontWeight: 800, flexShrink: 0,
                }}
              >!</span>
              <div>
                <div style={{ fontSize: 14, color: 'var(--text)' }}>If <strong style={{ color: 'var(--text-h)' }}>{stripIfPrefix(it)}</strong></div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function stripIfPrefix(text) {
  const t = String(text).trim()
  if (/^if\s+/i.test(t)) return t.replace(/^if\s+/i, '')
  return t
}
