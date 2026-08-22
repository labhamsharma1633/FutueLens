import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { createDecision } from '../api/decisions.js'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'

const STAGES = [
  {
    title: 'Understanding Strategic Decision',
    desc: 'Parsing question, core parameters, and contextual boundaries.',
  },
  {
    title: 'Retrieving Organizational Memory',
    desc: 'Querying vector index for relevant historical precedents and failure modes.',
  },
  {
    title: 'Mapping Domain & Expertise Vectors',
    desc: 'Identifying required cross-disciplinary models (finance, operations, risk).',
  },
  {
    title: 'Synthesizing Scenario Horizon',
    desc: 'Generating distinct plausible future pathways and divergence points.',
  },
  {
    title: 'Multi-Criteria Scenario Evaluation',
    desc: 'Scoring Goal Alignment, Risk Exposure, and Real-world Feasibility (0-10).',
  },
  {
    title: 'Executing “Break My Decision” Stress-Test',
    desc: 'Adversarial agent attacking fragile assumptions and exposing hidden vulnerabilities.',
  },
  {
    title: 'Compiling Executive Intelligence Report',
    desc: 'Synthesizing recommendations, residual risks, next steps, and trigger conditions.',
  },
]

const SUGGESTED_GOALS = [
  'Maximize revenue growth',
  'Minimize upfront capital burn',
  'Protect brand reputation',
  'Accelerate time to market',
  'Ensure regulatory compliance',
  'Retain high customer satisfaction',
]

const SUGGESTED_CONSTRAINTS = [
  'Limited cash runway (<12 months)',
  'Strict team bandwidth limits',
  'No compromises on security / compliance',
  'Cannot raise prices on existing users',
  'Timeline deadline < 60 days',
]

export default function NewDecision() {
  const navigate = useNavigate()
  const location = useLocation()
  const tmpl = location.state?.template

  const [input, setInput] = useState(tmpl?.question || '')
  const [context, setContext] = useState(tmpl?.context || '')
  const [goals, setGoals] = useState(Array.isArray(tmpl?.goals) ? tmpl.goals : [])
  const [constraints, setConstraints] = useState(Array.isArray(tmpl?.constraints) ? tmpl.constraints : [])
  const [goalDraft, setGoalDraft] = useState('')
  const [constraintDraft, setConstraintDraft] = useState('')
  const [error, setError] = useState(null)
  const [stage, setStage] = useState(-1) // -1 = idle, 0..N-1 = active stage
  const timersRef = useRef([])

  useEffect(() => () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }, [])

  function addItem(list, setList, draft, setDraft) {
    const v = draft.trim()
    if (!v) return
    if (list.includes(v)) {
      setDraft('')
      return
    }
    setList([...list, v])
    setDraft('')
  }

  function removeItem(setList, idx) {
    setList((prev) => prev.filter((_, i) => i !== idx))
  }

  function onKeyDown(e, list, setList, draft, setDraft) {
    if (e.key === 'Enter') {
      e.preventDefault()
      addItem(list, setList, draft, setDraft)
    }
  }

  function startStages() {
    setStage(0)
    for (let i = 1; i < STAGES.length; i++) {
      const t = setTimeout(() => setStage(i), 1200 * i)
      timersRef.current.push(t)
    }
  }

  function resetStages() {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
    setStage(-1)
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError(null)
    const trimmed = input.trim()
    if (!trimmed) {
      setError(new Error('Please describe the decision you want to analyze.'))
      return
    }
    startStages()
    const payload = {
      input: trimmed,
      context: context.trim() || undefined,
      goals: goals.length ? goals : undefined,
      constraints: constraints.length ? constraints : undefined,
    }
    try {
      const data = await createDecision(payload)
      const id = data?._id
      resetStages()
      if (!id) {
        setError(new Error('Unexpected response from server.'))
        return
      }
      navigate(`/decisions/${encodeURIComponent(id)}`)
    } catch (e2) {
      resetStages()
      setError(e2)
    }
  }

  const submitting = stage >= 0

  return (
    <main className="page stack-8">
      {/* Workspace Header */}
      <header className="workspace-header">
        <div className="row row-gap-2">
          <Badge tone="accent" size="sm" pulse={submitting}>
            {submitting ? '● Simulation in Progress' : 'AI Decision Workspace'}
          </Badge>
          <span className="text-muted" style={{ fontSize: 13 }}>
            Structured Strategic Formulation
          </span>
        </div>
        <h1 className="workspace-title">What strategic decision are you facing?</h1>
        <p className="workspace-sub">
          Formulate your question, add critical facts, and establish clear success metrics.
          FutureLens will simulate scenarios and aggressively stress-test its recommendation.
        </p>
      </header>

      {!submitting ? (
        <form className="workspace-form-card stack-6" onSubmit={onSubmit}>
          {/* Step 1: Decision Input */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="step-num">1</span>
              <div>
                <label className="field-label-prominent" htmlFor="decision-input">
                  Core Decision or Question
                </label>
                <div className="field-sub">
                  Be as specific as possible about the dilemma or strategic fork you are evaluating.
                </div>
              </div>
            </div>
            <textarea
              id="decision-input"
              className="textarea textarea-lg"
              placeholder="e.g. Should we pivot our pricing model from flat subscription to usage-based billing?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* Step 2: Situational Context */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="step-num">2</span>
              <div>
                <label className="field-label-prominent" htmlFor="decision-context">
                  Situational Context & Background <span className="text-muted">(Optional)</span>
                </label>
                <div className="field-sub">
                  What circumstances, data points, runway, or market dynamics matter most?
                </div>
              </div>
            </div>
            <textarea
              id="decision-context"
              className="textarea"
              placeholder="e.g. Current ARR is $1.8M with 15% MoM API call volume growth. Heavy users are consuming 70% of infrastructure costs without proportional revenue."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={3}
            />
          </div>

          {/* Step 3: Success Goals */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="step-num">3</span>
              <div>
                <label className="field-label-prominent">Success Goals & Criteria</label>
                <div className="field-sub">
                  What does an optimal outcome look like? (Type and press Enter)
                </div>
              </div>
            </div>

            <TagInput
              items={goals}
              draft={goalDraft}
              setDraft={setGoalDraft}
              onAdd={() => addItem(goals, setGoals, goalDraft, setGoalDraft)}
              onRemove={(i) => removeItem(setGoals, i)}
              onKeyDown={(e) => onKeyDown(e, goals, setGoals, goalDraft, setGoalDraft)}
              placeholder='e.g. "Increase gross margin to >80%" — press Enter'
            />

            {/* Suggested Goals Quick Chips */}
            <div className="suggested-chips-row">
              <span className="suggested-chips-label">Suggestions:</span>
              <div className="row row-gap-2 row-wrap">
                {SUGGESTED_GOALS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="suggested-chip"
                    onClick={() => {
                      if (!goals.includes(s)) setGoals([...goals, s])
                    }}
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 4: Guardrails & Constraints */}
          <div className="form-section">
            <div className="form-section-head">
              <span className="step-num">4</span>
              <div>
                <label className="field-label-prominent">Guardrails & Constraints</label>
                <div className="field-sub">
                  What boundaries or hard limits must the decision respect?
                </div>
              </div>
            </div>

            <TagInput
              items={constraints}
              draft={constraintDraft}
              setDraft={setConstraintDraft}
              onAdd={() => addItem(constraints, setConstraints, constraintDraft, setConstraintDraft)}
              onRemove={(i) => removeItem(setConstraints, i)}
              onKeyDown={(e) => onKeyDown(e, constraints, setConstraints, constraintDraft, setConstraintDraft)}
              placeholder='e.g. "Do not disrupt current enterprise contracts" — press Enter'
              tone="warning"
            />

            {/* Suggested Constraints Quick Chips */}
            <div className="suggested-chips-row">
              <span className="suggested-chips-label">Suggestions:</span>
              <div className="row row-gap-2 row-wrap">
                {SUGGESTED_CONSTRAINTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="suggested-chip suggested-chip-warning"
                    onClick={() => {
                      if (!constraints.includes(c)) setConstraints([...constraints, c])
                    }}
                  >
                    + {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="workspace-error-box">
              <strong>Simulation Error</strong>
              <div style={{ marginTop: 4, opacity: 0.9 }}>{error.message}</div>
            </div>
          )}

          {/* Submit Action Bar */}
          <div className="workspace-submit-bar">
            <div className="submit-hints">
              <span className="pulse-dot-accent" aria-hidden="true" />
              <span>Full LangGraph simulation typically takes ~30–45 seconds</span>
            </div>

            <Button variant="primary" size="lg" type="submit" className="submit-btn-glow">
              Stress-Test This Decision →
            </Button>
          </div>
        </form>
      ) : (
        <AnalysisStages stage={stage} />
      )}
    </main>
  )
}

function TagInput({ items, draft, setDraft, onAdd, onRemove, onKeyDown, placeholder, tone = 'accent' }) {
  return (
    <div className="tag-input-box">
      <div className="tag-input-row">
        <input
          className="input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          style={{ flex: 1 }}
        />
        <Button variant="secondary" onClick={onAdd}>
          + Add
        </Button>
      </div>

      {items.length > 0 && (
        <div className="tag-chips-list">
          {items.map((it, i) => (
            <span key={`${it}-${i}`} className={`chip chip-${tone}`}>
              <span>{it}</span>
              <button
                type="button"
                aria-label={`Remove ${it}`}
                className="chip-remove"
                onClick={() => onRemove(i)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function AnalysisStages({ stage }) {
  const currentStage = STAGES[stage] || STAGES[0]

  return (
    <div className="analyze-screen">
      {/* Animated Glowing Orb */}
      <div className="analyze-orb-wrap">
        <div className="analyze-orb" aria-hidden="true" />
        <div className="analyze-orb-aura" aria-hidden="true" />
      </div>

      <h2 className="analyze-title">Synthesizing Decision Intelligence…</h2>
      <p className="analyze-sub">
        {currentStage?.desc || 'Simulating scenario landscape and challenging assumptions.'}
      </p>

      {/* Real-time LangGraph Stage Tracker */}
      <div className="analyze-stages">
        {STAGES.map((s, i) => {
          const isDone = i < stage
          const isActive = i === stage

          return (
            <div
              key={s.title}
              className={`analyze-stage-row ${
                isDone ? 'analyze-stage-done' : isActive ? 'analyze-stage-active' : 'analyze-stage-pending'
              }`}
            >
              <div className="analyze-stage-dot">
                {isDone ? '✓' : isActive ? <span className="stage-active-pulse" /> : String(i + 1)}
              </div>
              <div className="analyze-stage-content">
                <div className="analyze-stage-label">{s.title}</div>
                {isActive && <div className="analyze-stage-active-desc">{s.desc}</div>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
