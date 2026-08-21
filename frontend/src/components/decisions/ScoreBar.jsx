import { clamp } from '../../utils/scoring.js'

/**
 * Horizontal meter for a 0-10 score.
 * higherBetter=true: higher value = greener (e.g. Goal Alignment, Feasibility)
 * higherBetter=false: higher value = redder (e.g. Risk Level)
 */
export default function ScoreBar({ value, max = 10, higherBetter = true, label, numericLabel }) {
  const safeValue = clamp(Number(value), 0, max)
  const pct = (safeValue / max) * 100
  const color = toneForScore(safeValue, higherBetter)
  return (
    <div>
      {(label || numericLabel) && (
        <div className="row row-between" style={{ marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--text-dim)' }}>{label}</span>
          <span style={{ fontSize: 12, color, fontWeight: 600 }}>
            {numericLabel ?? `${safeValue}/${max}`}
          </span>
        </div>
      )}
      <div
        role="meter"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={max}
        style={{
          height: 6,
          width: '100%',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: 999,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: 999,
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  )
}

function toneForScore(v, higherBetter) {
  // For higherBetter: 0-3 danger, 4-6 warning, 7-10 success
  // For higherBetter=false (risk): inverse.
  if (higherBetter) {
    if (v >= 7) return 'var(--success)'
    if (v >= 4) return 'var(--warning)'
    return 'var(--danger)'
  }
  if (v <= 3) return 'var(--success)'
  if (v <= 6) return 'var(--warning)'
  return 'var(--danger)'
}
