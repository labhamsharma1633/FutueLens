export function clamp(n, lo = 0, hi = 10) {
  const num = Number(n)
  if (!Number.isFinite(num)) return lo
  return Math.max(lo, Math.min(hi, num))
}

/**
 * Composite scenario score for ranking:
 * goalAlignment (0-10) + feasibility (0-10) - riskLevel (0-10).
 * Range: -10 to +20.
 */
export function scoreScenario(ev) {
  if (!ev) return -Infinity
  const g = clamp(ev.goalAlignment, 0, 10)
  const r = clamp(ev.riskLevel, 0, 10)
  const f = clamp(ev.feasibility, 0, 10)
  return g + f - r
}

/**
 * Computes scenario robustness percentage (0-100%).
 * Evaluates goal alignment (40%), feasibility (35%), and safety (inverse risk 25%).
 */
export function computeScenarioRobustness(ev) {
  if (!ev) return 72 // default baseline
  const g = clamp(ev.goalAlignment, 0, 10)
  const r = clamp(ev.riskLevel, 0, 10)
  const f = clamp(ev.feasibility, 0, 10)
  const safeRisk = 10 - r
  const weighted = (g * 0.4) + (f * 0.35) + (safeRisk * 0.25)
  return Math.round((weighted / 10) * 100)
}

/**
 * Get lowest (best) risk score across scenarios
 */
export function getLowestRisk(evaluations) {
  const evals = Array.isArray(evaluations) ? evaluations : []
  if (!evals.length) return null
  const risks = evals.map(e => Number(e?.riskLevel)).filter(Number.isFinite)
  if (!risks.length) return null
  return Math.min(...risks)
}

/**
 * Get average risk score across scenarios
 */
export function getAverageRisk(evaluations) {
  const evals = Array.isArray(evaluations) ? evaluations : []
  if (!evals.length) return null
  const risks = evals.map(e => Number(e?.riskLevel)).filter(Number.isFinite)
  if (!risks.length) return null
  const sum = risks.reduce((a, b) => a + b, 0)
  return Number((sum / risks.length).toFixed(1))
}

/**
 * Human-friendly date formatting
 */
export function formatDate(value) {
  if (!value) return ''
  try {
    const d = new Date(value)
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  } catch {
    return ''
  }
}

export function formatDateTime(value) {
  if (!value) return ''
  try {
    const d = new Date(value)
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}
