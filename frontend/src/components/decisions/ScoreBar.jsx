import { clamp } from '../../utils/scoring.js'

/**
 * Premium horizontal meter for a 0-10 score.
 * higherBetter=true: higher value = emerald/cyan (e.g. Goal Alignment, Feasibility)
 * higherBetter=false: higher value = rose/danger (e.g. Risk Level)
 */
export default function ScoreBar({
  value,
  max = 10,
  higherBetter = true,
  label,
  numericLabel,
  compact = false,
}) {
  const safeValue = clamp(Number(value), 0, max)
  const pct = (safeValue / max) * 100
  const tone = getScoreTone(safeValue, higherBetter)

  return (
    <div className={`score-bar-wrap ${compact ? 'score-bar-compact' : ''}`}>
      {(label || numericLabel) && (
        <div className="score-bar-header">
          <span className="score-bar-label">{label}</span>
          <span className={`score-bar-val text-${tone}`}>
            {numericLabel ?? `${safeValue}/${max}`}
          </span>
        </div>
      )}
      <div
        role="meter"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label || 'Score'}
        className="score-track"
      >
        <div
          className={`score-fill score-fill-${tone}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function getScoreTone(v, higherBetter) {
  if (higherBetter) {
    if (v >= 7.5) return 'success'
    if (v >= 5.0) return 'accent'
    if (v >= 3.5) return 'warning'
    return 'danger'
  }
  // Inverse for risk (lower risk is better)
  if (v <= 3.0) return 'success'
  if (v <= 5.0) return 'accent'
  if (v <= 7.0) return 'warning'
  return 'danger'
}
