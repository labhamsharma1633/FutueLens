import { Link } from 'react-router-dom'
import Badge from '../ui/Badge.jsx'
import { getLowestRisk, formatDate } from '../../utils/scoring.js'

export default function DecisionCard({ decision }) {
  if (!decision) return null
  const d = decision
  const recommendation = d?.finalInsight?.recommendation
  const verdict = d?.challenge?.verdict
  const status = d?.status || 'completed'
  const scenarioCount = Array.isArray(d?.scenarios) ? d.scenarios.length : 0
  const risk = getLowestRisk(d?.evaluation)

  const isReconsideration = verdict === 'recommendation_needs_reconsideration'
  const isHolds = verdict === 'recommendation_holds'

  const verdictTone = isReconsideration ? 'warning' : isHolds ? 'success' : 'neutral'
  const verdictLabel = isReconsideration
    ? 'Needs Reconsideration'
    : isHolds
    ? 'Stress-Tested'
    : 'Pending'

  return (
    <Link
      to={`/decisions/${encodeURIComponent(d._id)}`}
      className={`dcard ${isReconsideration ? 'dcard-warning' : ''}`}
      aria-label={`View analysis for ${d.input}`}
    >
      {/* Top Header */}
      <div className="dcard-head">
        <div className="row row-gap-2">
          <Badge
            tone={status === 'completed' ? 'success' : 'accent'}
            size="sm"
          >
            {status}
          </Badge>
          <Badge tone={verdictTone} size="sm">
            {verdictLabel}
          </Badge>
        </div>

        {scenarioCount > 0 && (
          <span className="dcard-scenarios-badge">
            {scenarioCount} {scenarioCount === 1 ? 'scenario' : 'scenarios'}
          </span>
        )}
      </div>

      {/* Decision Question */}
      <h3 className="dcard-q">
        {d.input || 'Untitled decision'}
      </h3>

      {/* Synthesized Recommendation snippet */}
      {recommendation && (
        <div className="dcard-rec">
          <div className="dcard-rec-label">RECOMMENDATION</div>
          <p className="dcard-rec-text">{recommendation}</p>
        </div>
      )}

      {/* Footer Metrics & Date */}
      <div className="dcard-foot">
        <span className="dcard-date">{formatDate(d.createdAt)}</span>

        {risk !== null && (
          <div className="dcard-risk">
            <span className="dcard-risk-label">Risk</span>
            <div className="dcard-risk-bar">
              <div
                className={`dcard-risk-fill fill-${risk <= 3 ? 'low' : risk <= 6 ? 'mid' : 'high'}`}
                style={{ width: `${Math.min(100, (risk / 10) * 100)}%` }}
              />
            </div>
            <span className={`dcard-risk-val text-${risk <= 3 ? 'success' : risk <= 6 ? 'warning' : 'danger'}`}>
              {risk}/10
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
