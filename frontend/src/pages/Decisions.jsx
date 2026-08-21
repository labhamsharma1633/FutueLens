import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDecisions } from '../api/decisions.js'
import DecisionCard from '../components/decisions/DecisionCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Button from '../components/ui/Button.jsx'

export default function Decisions() {
  const [decisions, setDecisions] = useState(null)
  const [error, setError] = useState(null)

  const load = async () => {
    setError(null)
    try {
      const data = await getDecisions()
      setDecisions(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e)
      setDecisions([])
    }
  }

  useEffect(() => {
    // Defer to a microtask to avoid the synchronous setState-in-effect cascade.
    Promise.resolve().then(load)
  }, [])

  return (
    <main className="page stack-8">
      <header className="row row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <div className="stack-2">
          <span className="section-title">All Decisions</span>
          <h1 style={{ fontSize: 28 }}>Decision History</h1>
          <p className="dim" style={{ fontSize: 14 }}>
            Every decision you’ve analyzed. Click any to revisit its stress test.
          </p>
        </div>
        <Link to="/decisions/new"><Button variant="primary">+ New Decision</Button></Link>
      </header>

      {error ? (
        <ErrorState
          title="Couldn’t load decisions"
          message={error.message}
          onRetry={load}
        />
      ) : decisions === null ? (
        <div className="grid-cards">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card stack-2">
              <div className="skeleton" style={{ height: 12, width: '40%' }} />
              <div className="skeleton" style={{ height: 16, width: '90%' }} />
              <div className="skeleton" style={{ height: 12, width: '70%' }} />
            </div>
          ))}
        </div>
      ) : decisions.length === 0 ? (
        <EmptyState
          title="No decisions yet"
          description="Run your first decision through FutureLens to start your history."
          action={<Link to="/decisions/new"><Button variant="primary">Analyze a Decision</Button></Link>}
        />
      ) : (
        <div className="grid-cards">
          {decisions.map((d) => <DecisionCard key={d._id} decision={d} />)}
        </div>
      )}
    </main>
  )
}
