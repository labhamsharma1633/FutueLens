import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDecisions } from '../api/decisions.js'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import DecisionCard from '../components/decisions/DecisionCard.jsx'
import LoadingState from '../components/ui/LoadingState.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'

export default function Dashboard() {
  const [decisions, setDecisions] = useState(null)
  const [error, setError] = useState(null)

  const load = async () => {
    setError(null)
    try {
      const data = await getDecisions()
      setDecisions(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e)
    }
  }

  useEffect(() => {
    // Defer to a microtask to avoid the synchronous setState-in-effect cascade.
    Promise.resolve().then(load)
  }, [])

  const recent = (decisions || []).slice(0, 5)

  return (
    <main className="page stack-8">
      {/* Hero */}
      <section className="card" style={{ padding: 36, position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background:
              'radial-gradient(600px 200px at 80% 0%, rgba(124,140,255,0.18), transparent 60%),' +
              'radial-gradient(400px 200px at 0% 100%, rgba(167,139,250,0.12), transparent 60%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', maxWidth: 760 }}>
          <div className="row row-gap-2" style={{ marginBottom: 18 }}>
            <Badge tone="accent">Decision Intelligence</Badge>
            <span className="muted" style={{ fontSize: 13 }}>Stress-test what you’re about to decide</span>
          </div>
          <h1 style={{ fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Make better decisions.<br />
            <span style={{ background: 'var(--accent-grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Before they become expensive mistakes.
            </span>
          </h1>
          <p className="dim" style={{ marginTop: 14, fontSize: 16, maxWidth: 620 }}>
            FutureLens analyzes scenarios, challenges your assumptions, and shows what could change your decision —
            before you act on it.
          </p>
          <div className="row row-gap-3 row-wrap" style={{ marginTop: 24 }}>
            <Link to="/decisions/new"><Button variant="primary" size="lg">Analyze a Decision →</Button></Link>
            <Link to="/decisions"><Button variant="secondary" size="lg">View Decisions</Button></Link>
          </div>
        </div>
      </section>

      {/* Recent */}
      <section>
        <div className="row row-between" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 18 }}>Recent Decisions</h2>
          {decisions && decisions.length > 0 && (
            <Link to="/decisions" className="dim" style={{ fontSize: 13 }}>View all →</Link>
          )}
        </div>

        {error ? (
          <ErrorState
            title="Couldn’t load decisions"
            message={error.message}
            onRetry={load}
          />
        ) : decisions === null ? (
          <div className="grid-cards">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card">
                <LoadingState><></></LoadingState>
                <div className="skeleton" style={{ height: 14, width: '80%' }} />
                <div className="skeleton" style={{ height: 12, width: '40%', marginTop: 10 }} />
              </div>
            ))}
          </div>
        ) : recent.length === 0 ? (
          <EmptyState
            title="No decisions yet"
            description="Run your first decision through FutureLens to see it here."
            action={<Link to="/decisions/new"><Button variant="primary">Analyze a Decision</Button></Link>}
          />
        ) : (
          <div className="grid-cards">
            {recent.map((d) => <DecisionCard key={d._id} decision={d} />)}
          </div>
        )}
      </section>
    </main>
  )
}
