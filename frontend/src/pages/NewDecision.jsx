import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createDecision } from '../api/decisions.js'
import Button from '../components/ui/Button.jsx'

const STAGES = [
  'Understanding decision',
  'Analyzing domains',
  'Generating scenarios',
  'Evaluating options',
  'Stress-testing recommendation',
]

export default function NewDecision() {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [context, setContext] = useState('')
  const [goals, setGoals] = useState([])
  const [constraints, setConstraints] = useState([])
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
    if (list.includes(v)) { setDraft(''); return }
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
      const t = setTimeout(() => setStage(i), 900 * i)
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
      <header className="stack-3">
        <div className="row row-gap-2"><span className="section-title">New Decision</span></div>
        <h1 style={{ fontSize: 28 }}>What decision are you trying to make?</h1>
        <p className="dim" style={{ maxWidth: 640 }}>
          Describe the decision, add context, and list any goals or constraints.
          FutureLens will analyze scenarios and stress-test its own recommendation.
        </p>
      </header>

      {!submitting ? (
        <form className="card stack-6" onSubmit={onSubmit}>
          <div>
            <label className="field-label" htmlFor="decision-input">Decision</label>
            <textarea
              id="decision-input"
              className="textarea textarea-lg"
              placeholder="Should I open a second restaurant?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={3}
              required
            />
          </div>

          <div>
            <label className="field-label" htmlFor="decision-context">Context (optional)</label>
            <textarea
              id="decision-context"
              className="textarea"
              placeholder="My first restaurant is profitable but I have limited capital."
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={3}
            />
            <div className="field-help">Any facts that help the model understand the situation.</div>
          </div>

          <TagInput
            label="Goals"
            placeholder='e.g. "Increase revenue" — press Enter'
            items={goals}
            draft={goalDraft}
            setDraft={setGoalDraft}
            onAdd={() => addItem(goals, setGoals, goalDraft, setGoalDraft)}
            onRemove={(i) => removeItem(setGoals, i)}
            onKeyDown={(e) => onKeyDown(e, goals, setGoals, goalDraft, setGoalDraft)}
            help="What does a good outcome look like?"
          />

          <TagInput
            label="Constraints"
            placeholder='e.g. "Limited capital" — press Enter'
            items={constraints}
            draft={constraintDraft}
            setDraft={setConstraintDraft}
            onAdd={() => addItem(constraints, setConstraints, constraintDraft, setConstraintDraft)}
            onRemove={(i) => removeItem(setConstraints, i)}
            onKeyDown={(e) => onKeyDown(e, constraints, setConstraints, constraintDraft, setConstraintDraft)}
            help="Boundaries that limit the options."
          />

          {error && (
            <div className="card" style={{ background: 'var(--danger-bg)', borderColor: 'var(--danger-border)', color: 'var(--danger)' }}>
              <strong>Couldn’t analyze this decision.</strong>
              <div style={{ marginTop: 4, opacity: 0.85 }}>{error.message}</div>
            </div>
          )}

          <div className="row row-gap-3 row-between" style={{ marginTop: 4 }}>
            <span className="muted" style={{ fontSize: 13 }}>Takes ~30–60 seconds</span>
            <Button variant="primary" size="lg" type="submit">Analyze Decision →</Button>
          </div>
        </form>
      ) : (
        <AnalysisStages stage={stage} />
      )}
    </main>
  )
}

function TagInput({ label, items, draft, setDraft, onAdd, onRemove, onKeyDown, placeholder, help }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <div className="row row-gap-2" style={{ alignItems: 'stretch' }}>
        <input
          className="input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          style={{ flex: 1 }}
        />
        <Button variant="secondary" onClick={onAdd}>Add</Button>
      </div>
      {items.length > 0 && (
        <div className="row row-gap-2 row-wrap" style={{ marginTop: 10 }}>
          {items.map((it, i) => (
            <span key={`${it}-${i}`} className="chip">
              {it}
              <button type="button" aria-label={`Remove ${it}`} className="chip-remove" onClick={() => onRemove(i)}>×</button>
            </span>
          ))}
        </div>
      )}
      {help && <div className="field-help">{help}</div>}
    </div>
  )
}

function AnalysisStages({ stage }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: 48 }}>
      <div
        aria-hidden
        style={{
          width: 56, height: 56, borderRadius: 16,
          margin: '0 auto 16px',
          background: 'var(--accent-grad)',
          boxShadow: '0 12px 30px rgba(124,140,255,0.35)',
          animation: 'pulse 1.8s ease-in-out infinite',
        }}
      />
      <div style={{ color: 'var(--text-h)', fontSize: 18, fontWeight: 600 }}>Analyzing your decision…</div>
      <div className="dim" style={{ marginTop: 6, fontSize: 13 }}>This usually takes under a minute.</div>
      <ul style={{ listStyle: 'none', padding: 0, margin: '28px auto 0', maxWidth: 460 }}>
        {STAGES.map((label, i) => {
          const done = i < stage
          const active = i === stage
          return (
            <li key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderTop: i ? '1px solid var(--border)' : 'none' }}>
              <Dot done={done} active={active} />
              <span style={{
                color: done ? 'var(--text)' : active ? 'var(--text-h)' : 'var(--text-muted)',
                fontSize: 14,
              }}>{label}</span>
            </li>
          )
        })}
      </ul>
      <style>{`@keyframes pulse { 0%,100% { transform: scale(1); opacity: 1 } 50% { transform: scale(1.06); opacity: 0.85 } }`}</style>
    </div>
  )
}

function Dot({ done, active }) {
  if (done) {
    return (
      <span aria-hidden style={{
        width: 18, height: 18, borderRadius: '50%',
        background: 'var(--success-bg)', border: '1px solid var(--success-border)',
        color: 'var(--success)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 700,
      }}>✓</span>
    )
  }
  if (active) {
    return (
      <span aria-hidden style={{
        width: 18, height: 18, borderRadius: '50%',
        background: 'var(--accent-grad)',
        boxShadow: '0 0 0 4px rgba(124,140,255,0.18)',
      }} />
    )
  }
  return (
    <span aria-hidden style={{
      width: 18, height: 18, borderRadius: '50%',
      background: 'rgba(255,255,255,0.04)',
      border: '1px solid var(--border-strong)',
    }} />
  )
}
