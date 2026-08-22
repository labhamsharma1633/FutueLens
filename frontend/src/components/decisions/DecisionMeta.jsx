import { useState } from 'react'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import { formatDateTime } from '../../utils/scoring.js'

export default function DecisionMeta({ decision }) {
  const [showContext, setShowContext] = useState(true)
  if (!decision) return null

  const {
    input,
    context,
    goals,
    constraints,
    inferredDomains,
    requiredExpertise,
    status = 'completed',
    createdAt,
  } = decision

  const verdict = decision?.challenge?.verdict
  const isReconsideration = verdict === 'recommendation_needs_reconsideration'
  const isHolds = verdict === 'recommendation_holds'

  return (
    <section className="meta-executive-card">
      {/* Top Meta Bar */}
      <div className="meta-top-bar">
        <div className="row row-gap-2 row-wrap">
          <Badge
            tone={status === 'completed' ? 'success' : status === 'failed' ? 'danger' : 'accent'}
            size="sm"
          >
            ● {status.toUpperCase()}
          </Badge>

          <Badge
            tone={isReconsideration ? 'warning' : isHolds ? 'success' : 'neutral'}
            size="sm"
            pulse={isHolds}
          >
            {isReconsideration
              ? '⚠ Needs Reconsideration'
              : isHolds
              ? '✓ Survived Stress-Test'
              : 'Stress-Test Pending'}
          </Badge>

          <span className="meta-timestamp">
            Analyzed {formatDateTime(createdAt)}
          </span>
        </div>

        <div className="row row-gap-2">
          {context && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setShowContext(!showContext)}
            >
              {showContext ? 'Hide Context ↑' : 'View Context ↓'}
            </Button>
          )}
        </div>
      </div>

      {/* Decision Question */}
      <h1 className="meta-decision-title">
        {input || 'Untitled Decision Assessment'}
      </h1>

      {/* Context Block */}
      {context && showContext && (
        <div className="meta-context-box">
          <div className="meta-context-label">SITUATIONAL CONTEXT & BACKGROUND</div>
          <p className="meta-context-text">{context}</p>
        </div>
      )}

      {/* Structured Parameters Grid */}
      <div className="meta-params-grid">
        <ParamPillGroup
          label="Goals & Success Criteria"
          items={goals}
          emptyText="No explicit goals specified"
          tone="success"
        />
        <ParamPillGroup
          label="Guardrails & Constraints"
          items={constraints}
          emptyText="No explicit constraints specified"
          tone="warning"
        />
        <ParamPillGroup
          label="Inferred Domains"
          items={inferredDomains}
          emptyText="General Decision Intelligence"
          tone="accent"
        />
        <ParamPillGroup
          label="Required Expertise"
          items={requiredExpertise}
          emptyText="Multi-disciplinary Synthesis"
          tone="info"
        />
      </div>
    </section>
  )
}

function ParamPillGroup({ label, items, emptyText, tone }) {
  const list = Array.isArray(items) ? items.filter(Boolean) : []
  return (
    <div className="meta-param-group">
      <div className="meta-param-label">{label}</div>
      {list.length === 0 ? (
        <span className="meta-param-empty">{emptyText}</span>
      ) : (
        <div className="meta-chips-wrap">
          {list.map((it, i) => (
            <span key={`${it}-${i}`} className={`param-chip param-chip-${tone}`}>
              {it}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
