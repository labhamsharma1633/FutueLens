import { useState } from 'react'
import Button from '../ui/Button.jsx'

export default function NextSteps({ steps }) {
  const [copied, setCopied] = useState(false)
  const items = Array.isArray(steps) ? steps.filter(Boolean) : []

  const copyPlan = () => {
    if (!items.length) return
    const text = items.map((s, i) => `${i + 1}. ${s}`).join('\n')
    navigator.clipboard?.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="next-steps-panel">
      <div className="next-steps-header">
        <div>
          <div className="row row-gap-2">
            <span className="next-steps-badge">
              <span className="next-steps-dot" aria-hidden="true" />
              Action Roadmap
            </span>
            <span className="text-muted" style={{ fontSize: 12 }}>Implementation Sequence</span>
          </div>
          <h2 className="next-steps-title">Recommended Execution Sequence</h2>
          <p className="next-steps-sub">
            Concrete milestones to implement this decision while validating key assumptions along the way.
          </p>
        </div>

        {items.length > 0 && (
          <Button variant="secondary" size="sm" onClick={copyPlan}>
            {copied ? '✓ Plan Copied' : '📋 Copy Steps'}
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="next-steps-empty">No explicit next steps provided.</div>
      ) : (
        <div className="next-steps-list">
          {items.map((s, i) => (
            <div key={i} className="next-step-row">
              <div className="next-step-badge">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="next-step-body">
                <div className="next-step-phase">PHASE {i + 1}</div>
                <div className="next-step-text">{s}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
