import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'

const STATUS_TONE = {
  completed: 'success',
  processing: 'info',
  failed: 'danger',
  pending: 'warning',
}

function verdictTone(verdict) {
  if (verdict === 'recommendation_needs_reconsideration') return 'warning'
  if (verdict === 'recommendation_holds') return 'success'
  return 'neutral'
}

function verdictLabel(verdict) {
  if (verdict === 'recommendation_needs_reconsideration') return 'Needs reconsideration'
  if (verdict === 'recommendation_holds') return 'Recommendation holds'
  return verdict || '—'
}

function riskLevelFromEvaluation(d) {
  // Find the lowest risk (best) score across evaluations, lower is better.
  const evals = Array.isArray(d?.evaluation) ? d.evaluation : []
  if (!evals.length) return null
  const risks = evals.map((e) => Number(e.riskLevel)).filter(Number.isFinite)
  if (!risks.length) return null
  return Math.min(...risks) // best (lowest) risk across scenarios
}

export default function DecisionCard({ decision }) {
  if (!decision) return null
  const d = decision
  const recommendation = d?.finalInsight?.recommendation
  const verdict = d?.challenge?.verdict
  const status = d?.status || 'completed'
  const risk = riskLevelFromEvaluation(d)

  return (
    <Link to={`/decisions/${encodeURIComponent(d._id)}`} className="card" style={{ display: 'block' }}>
      <div className="row row-between" style={{ marginBottom: 10 }}>
        <Badge tone={STATUS_TONE[status] || 'neutral'}>{status}</Badge>
        <Badge tone={verdictTone(verdict)}>{verdictLabel(verdict)}</Badge>
      </div>
      <div style={{ color: 'var(--text-h)', fontWeight: 600, fontSize: 15, lineHeight: 1.35, marginBottom: 8 }}>
        {d.input || 'Untitled decision'}
      </div>
      <p className="dim" style={{ fontSize: 13, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {recommendation || 'No recommendation available.'}
      </p>
      <div className="row row-between" style={{ marginTop: 16 }}>
        <span className="muted" style={{ fontSize: 12 }}>{formatDate(d.createdAt)}</span>
        {risk != null && (
          <span className="row row-gap-2" style={{ fontSize: 12, color: 'var(--text-dim)' }}>
            <span>Risk</span>
            <strong style={{ color: risk <= 3 ? 'var(--success)' : risk <= 6 ? 'var(--warning)' : 'var(--danger)' }}>
              {risk}/10
            </strong>
          </span>
        )}
      </div>
    </Link>
  )
}

function formatDate(value) {
  if (!value) return ''
  try {
    return new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
  } catch {
    return ''
  }
}
