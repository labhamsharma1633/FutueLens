import { useEffect, useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { getDecisions } from '../api/decisions.js'
import DecisionCard from '../components/decisions/DecisionCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import { getLowestRisk } from '../utils/scoring.js'

const FILTER_TABS = [
  { id: 'all', label: 'All Decisions' },
  { id: 'holds', label: 'Stress-Tested (Holds)' },
  { id: 'reconsider', label: 'Needs Reconsideration' },
  { id: 'high_risk', label: 'High Risk Profile' },
]

export default function Decisions() {
  const [decisions, setDecisions] = useState(null)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('all')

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
    Promise.resolve().then(load)
  }, [])

  const filteredDecisions = useMemo(() => {
    if (!decisions) return []
    return decisions.filter((d) => {
      const q = (d?.input || '').toLowerCase()
      const rec = (d?.finalInsight?.recommendation || '').toLowerCase()
      const searchMatches = !search.trim() || q.includes(search.toLowerCase()) || rec.includes(search.toLowerCase())

      if (!searchMatches) return false

      const verdict = d?.challenge?.verdict
      if (activeTab === 'holds') return verdict === 'recommendation_holds'
      if (activeTab === 'reconsider') return verdict === 'recommendation_needs_reconsideration'
      if (activeTab === 'high_risk') {
        const risk = getLowestRisk(d?.evaluation)
        return risk !== null && risk >= 6
      }
      return true
    })
  }, [decisions, search, activeTab])

  const totalCount = decisions ? decisions.length : 0
  const holdsCount = (decisions || []).filter((d) => d?.challenge?.verdict === 'recommendation_holds').length
  const reconsiderCount = (decisions || []).filter((d) => d?.challenge?.verdict === 'recommendation_needs_reconsideration').length

  return (
    <main className="page stack-8">
      {/* Header */}
      <header className="archive-header">
        <div className="stack-2">
          <div className="row row-gap-2">
            <span className="section-pill">Decision Intelligence Archive</span>
            <Badge tone="neutral" size="sm">
              {totalCount} Total
            </Badge>
          </div>
          <h1 className="archive-title">Historical Decision Audit Trail</h1>
          <p className="archive-sub">
            Review previous simulations, scenario trade-offs, and adversarial challenge results.
          </p>
        </div>

        <Link to="/decisions/new">
          <Button variant="primary" size="md">
            + Stress-Test a Decision
          </Button>
        </Link>
      </header>

      {/* Search & Filter Bar */}
      <div className="archive-controls-bar">
        {/* Search input */}
        <div className="archive-search-box">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            className="archive-search-input"
            placeholder="Search by decision question, recommendation, or keyword…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearch('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="archive-tabs">
          {FILTER_TABS.map((tab) => {
            let count = null
            if (tab.id === 'all') count = totalCount
            if (tab.id === 'holds') count = holdsCount
            if (tab.id === 'reconsider') count = reconsiderCount

            return (
              <button
                key={tab.id}
                type="button"
                className={`archive-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.label}</span>
                {count !== null && (
                  <span className="archive-tab-count">{count}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Decisions List Content */}
      {error ? (
        <ErrorState
          title="Couldn’t load decision history"
          message={error.message}
          onRetry={load}
        />
      ) : decisions === null ? (
        <div className="grid-cards">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="dcard">
              <div className="skeleton" style={{ height: 16, width: '40%' }} />
              <div className="skeleton" style={{ height: 22, width: '90%', marginTop: 12 }} />
              <div className="skeleton" style={{ height: 14, width: '100%', marginTop: 12 }} />
              <div className="skeleton" style={{ height: 14, width: '70%', marginTop: 6 }} />
              <div className="skeleton" style={{ height: 12, width: '35%', marginTop: 16 }} />
            </div>
          ))}
        </div>
      ) : decisions.length === 0 ? (
        <EmptyState
          title="No decisions analyzed yet"
          description="Start your first decision analysis to build your organizational memory and decision history."
          action={
            <Link to="/decisions/new">
              <Button variant="primary">+ Analyze First Decision</Button>
            </Link>
          }
        />
      ) : filteredDecisions.length === 0 ? (
        <div className="state-box">
          <div className="state-title">No matching decisions</div>
          <div className="state-desc">
            No decisions match your search query &ldquo;{search}&rdquo; or the active filter.
          </div>
          <div className="state-action">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('')
                setActiveTab('all')
              }}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid-cards">
          {filteredDecisions.map((d) => (
            <DecisionCard key={d._id} decision={d} />
          ))}
        </div>
      )}
    </main>
  )
}
