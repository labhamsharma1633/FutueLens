export default function RiskList({ risks }) {
  const items = Array.isArray(risks) ? risks : []
  return (
    <section className="card">
      <span className="section-title" style={{ color: 'var(--danger)' }}>Risks</span>
      {items.length === 0 ? (
        <p className="muted" style={{ fontSize: 14 }}>No risks identified.</p>
      ) : (
        <ul className="stack-3" style={{ listStyle: 'none', padding: 0, margin: '12px 0 0' }}>
          {items.map((r, i) => (
            <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <span
                aria-hidden
                style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--danger)', marginTop: 8, flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 14 }}>{r}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
