import Badge from '../ui/Badge.jsx'

function formatDate(value) {
  if (!value) return ''
  try {
    return new Date(value).toLocaleString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  } catch { return '' }
}

export default function DecisionMeta({ decision }) {
  if (!decision) return null
  const { input, context, goals, constraints, inferredDomains, requiredExpertise, status, createdAt } = decision
  const verdict = decision?.challenge?.verdict

  return (
    <section className="card stack-4">
      <header className="stack-2">
        <div className="row row-gap-2 row-wrap">
          <Badge tone={status === 'completed' ? 'success' : status === 'failed' ? 'danger' : 'info'}>
            {status || 'unknown'}
          </Badge>
          <Badge tone={verdict === 'recommendation_needs_reconsideration' ? 'warning' : 'success'}>
            {verdict === 'recommendation_needs_reconsideration' ? 'Needs reconsideration' :
             verdict === 'recommendation_holds' ? 'Stress-tested' :
             'No verdict'}
          </Badge>
          <span className="muted" style={{ fontSize: 12 }}>{formatDate(createdAt)}</span>
        </div>
        <h1 style={{ fontSize: 28, lineHeight: 1.2 }}>{input || 'Untitled decision'}</h1>
      </header>

      {context && (
        <div>
          <div className="section-title">Context</div>
          <p style={{ fontSize: 14 }}>{context}</p>
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        }}
      >
        <List label="Goals" items={goals} emptyText="No goals provided." />
        <List label="Constraints" items={constraints} emptyText="No constraints provided." />
        <List label="Inferred Domains" items={inferredDomains} emptyText="No domains inferred." />
        <List label="Required Expertise" items={requiredExpertise} emptyText="No expertise inferred." />
      </div>
    </section>
  )
}

function List({ label, items, emptyText }) {
  const list = Array.isArray(items) ? items : []
  return (
    <div>
      <div className="section-title">{label}</div>
      {list.length === 0 ? (
        <p className="muted" style={{ fontSize: 13 }}>{emptyText}</p>
      ) : (
        <div className="row row-gap-2 row-wrap" style={{ marginTop: 4 }}>
          {list.map((it, i) => (
            <span key={`${it}-${i}`} className="chip">{it}</span>
          ))}
        </div>
      )}
    </div>
  )
}
