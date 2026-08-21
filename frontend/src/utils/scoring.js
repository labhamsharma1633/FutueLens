export function clamp(n, lo, hi) {
  if (!Number.isFinite(n)) return 0
  return Math.max(lo, Math.min(hi, n))
}

/**
 * Higher score = stronger scenario.
 * Components: goalAlignment (higher better) + feasibility (higher better) - riskLevel (higher worse).
 */
export function scoreScenario(ev) {
  if (!ev) return -Infinity
  const g = Number(ev.goalAlignment) || 0
  const r = Number(ev.riskLevel) || 0
  const f = Number(ev.feasibility) || 0
  return g + f - r
}
