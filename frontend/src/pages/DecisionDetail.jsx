import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getDecisionById } from '../api/decisions.js'
import DecisionAnalysis from '../components/decisions/DecisionAnalysis.jsx'
import LoadingState from '../components/ui/LoadingState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Button from '../components/ui/Button.jsx'

export default function DecisionDetail() {
  const { id } = useParams()
  const [decision, setDecision] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getDecisionById(id)
      setDecision(data)
    } catch (e) {
      setError(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!id) return
    // Defer to a microtask to avoid the synchronous setState-in-effect cascade.
    Promise.resolve().then(load)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return (
    <main className="page stack-8">
      <div className="row row-gap-3 row-between" style={{ flexWrap: 'wrap' }}>
        <Link to="/decisions" className="dim" style={{ fontSize: 13 }}>← Back to decisions</Link>
        <Link to="/decisions/new"><Button variant="secondary" size="sm">+ New Decision</Button></Link>
      </div>

      {loading && <DecisionDetailSkeleton />}
      {error && (
        <ErrorState
          title="Couldn’t load this decision"
          message={error.message}
          onRetry={load}
        />
      )}
      {!loading && !error && decision && <DecisionAnalysis decision={decision} />}
      {!loading && !error && !decision && (
        <LoadingState label="Decision not found" />
      )}
    </main>
  )
}

function DecisionDetailSkeleton() {
  return (
    <div className="stack-8">
      <div className="card stack-3">
        <div className="row row-gap-2"><div className="skeleton" style={{ width: 80, height: 18 }} /><div className="skeleton" style={{ width: 120, height: 18 }} /></div>
        <div className="skeleton" style={{ width: '70%', height: 28 }} />
        <div className="skeleton" style={{ width: '100%', height: 12 }} />
        <div className="skeleton" style={{ width: '90%', height: 12 }} />
      </div>
      <div className="card stack-3">
        <div className="skeleton" style={{ width: '50%', height: 22 }} />
        <div className="skeleton" style={{ width: '90%', height: 14 }} />
        <div className="skeleton" style={{ width: '70%', height: 14 }} />
      </div>
      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="card stack-2">
            <div className="skeleton" style={{ width: '60%', height: 18 }} />
            <div className="skeleton" style={{ width: '100%', height: 10 }} />
            <div className="skeleton" style={{ width: '80%', height: 10 }} />
            <div className="skeleton" style={{ width: '100%', height: 6 }} />
            <div className="skeleton" style={{ width: '100%', height: 6 }} />
            <div className="skeleton" style={{ width: '100%', height: 6 }} />
          </div>
        ))}
      </div>
    </div>
  )
}
