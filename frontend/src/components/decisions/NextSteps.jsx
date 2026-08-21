export default function NextSteps({ steps }) {
  const items = Array.isArray(steps) ? steps : []
  return (
    <section className="card">
      <span className="section-title" style={{ color: 'var(--success)' }}>Action Plan</span>
      <h2 style={{ fontSize: 20, margin: '6px 0 14px' }}>Next Steps</h2>
      {items.length === 0 ? (
        <p className="muted" style={{ fontSize: 14 }}>No next steps suggested.</p>
      ) : (
        <ol className="stack-3" style={{ listStyle: 'none', padding: 0, margin: 0, counterReset: 'step' }}>
          {items.map((s, i) => (
            <li
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '44px 1fr',
                gap: 12,
                alignItems: 'flex-start',
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'var(--success-bg)',
                  border: '1px solid var(--success-border)',
                  color: 'var(--success)',
                  display: 'grid', placeItems: 'center',
                  fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div style={{ paddingTop: 8, fontSize: 14 }}>{s}</div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
