export default function TradeoffList({ tradeoffs }) {
  const items = Array.isArray(tradeoffs) ? tradeoffs : []
  return (
    <section className="card">
      <span className="section-title" style={{ color: 'var(--info)' }}>Tradeoffs</span>
      {items.length === 0 ? (
        <p className="muted" style={{ fontSize: 14 }}>No tradeoffs identified.</p>
      ) : (
        <ul className="stack-3" style={{ listStyle: 'none', padding: 0, margin: '12px 0 0' }}>
          {items.map((t, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span
                aria-hidden
                style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--info)', marginTop: 8, flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 14 }}>{t}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
