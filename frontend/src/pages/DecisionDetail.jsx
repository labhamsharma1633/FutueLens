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
    Promise.resolve().then(load)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return (
    <main className="page stack-8">
      {/* Navigation & Action Bar */}
      <div className="report-action-bar">
        <Link to="/decisions" className="report-back-link">
          ← Back to Decision Archive
        </Link>
        <div className="row row-gap-2">
          <Link to="/decisions/new">
            <Button variant="secondary" size="sm">
              + New Decision
            </Button>
          </Link>
        </div>
      </div>

      {loading && <DecisionDetailSkeleton />}

      {error && (
        <ErrorState
          title="Couldn’t load this decision report"
          message={error.message}
          onRetry={load}
        />
      )}

      {!loading && !error && decision && (
        <DecisionAnalysis decision={decision} />
      )}

      {!loading && !error && !decision && (
        <LoadingState label="Decision record not found" />
      )}
    </main>
  )
}

function DecisionDetailSkeleton() {
  return (
    <div className="decision-report-stack">
      {/* Header Skeleton */}
      <div className="meta-executive-card">
        <div className="row row-gap-2">
          <div className="skeleton" style={{ width: 100, height: 24, borderRadius: 999 }} />
          <div className="skeleton" style={{ width: 140, height: 24, borderRadius: 999 }} />
          <div className="skeleton" style={{ width: 180, height: 16 }} />
        </div>
        <div className="skeleton" style={{ width: '80%', height: 36, marginTop: 18 }} />
        <div className="skeleton" style={{ width: '100%', height: 60, marginTop: 16 }} />
        <div className="meta-params-grid" style={{ marginTop: 20 }}>
          <div className="skeleton" style={{ height: 44, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 44, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 44, borderRadius: 10 }} />
          <div className="skeleton" style={{ height: 44, borderRadius: 10 }} />
        </div>
      </div>

      {/* Recommendation Hero Skeleton */}
      <div className="rec-card-hero" style={{ minHeight: 180 }}>
        <div className="skeleton" style={{ width: 140, height: 20 }} />
        <div className="skeleton" style={{ width: '90%', height: 32, marginTop: 14 }} />
        <div className="skeleton" style={{ width: '100%', height: 16, marginTop: 14 }} />
        <div className="skeleton" style={{ width: '70%', height: 16, marginTop: 6 }} />
      </div>

      {/* Scenario Grid Skeleton */}
      <div className="scenario-cards-grid">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="scenario-branch-card">
            <div className="skeleton" style={{ width: 80, height: 18 }} />
            <div className="skeleton" style={{ width: '85%', height: 22, marginTop: 12 }} />
            <div className="skeleton" style={{ width: '100%', height: 14, marginTop: 8 }} />
            <div className="skeleton" style={{ width: '100%', height: 8, marginTop: 18 }} />
            <div className="skeleton" style={{ width: '100%', height: 8, marginTop: 12 }} />
            <div className="skeleton" style={{ width: '100%', height: 8, marginTop: 12 }} />
          </div>
        ))}
      </div>
    </div>
  )
}
