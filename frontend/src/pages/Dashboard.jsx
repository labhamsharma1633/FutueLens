import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getDecisions } from '../api/decisions.js'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'
import DecisionCard from '../components/decisions/DecisionCard.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import ErrorState from '../components/ui/ErrorState.jsx'
import { getAverageRisk } from '../utils/scoring.js'

const STARTER_TEMPLATES = [
  {
    title: 'Scale B2B Pricing Tier',
    question: 'Should we introduce a dedicated Enterprise tier with custom sales or keep a self-serve team tier?',
    context: 'Current ARR is $2.4M with high organic growth, but large customers are requesting custom SLAs and SOC2 compliance.',
    goals: ['Increase ACV to >$25k', 'Maintain short sales cycles'],
    constraints: ['Sales team limited to 2 reps', '12 months cash runway'],
  },
  {
    title: 'Regional Expansion vs Hub',
    question: 'Should we open a second physical retail/commissary hub in a neighboring city?',
    context: 'Our primary location is at 95% capacity and delivery demand from neighboring suburbs is growing 25% MoM.',
    goals: ['Expand market share', 'Test demand with low overhead'],
    constraints: ['Max $75,000 upfront capex', 'Must not dilute core brand reputation'],
  },
  {
    title: 'Senior Hire vs Specialized Agency',
    question: 'Should we hire a full-time VP of Growth or contract a specialized performance marketing agency?',
    context: 'We need rapid customer acquisition for our new product launch over the next two quarters.',
    goals: ['Accelerate user acquisition', 'Build long-term internal playbook'],
    constraints: ['Budget capped at $15k/month', 'Need immediate campaign execution in <3 weeks'],
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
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
    Promise.resolve().then(load)
  }, [])

  const recent = (decisions || []).slice(0, 6)
  const totalCount = decisions ? decisions.length : 0

  // Calculate metrics
  const holdsCount = (decisions || []).filter(
    (d) => d?.challenge?.verdict === 'recommendation_holds'
  ).length
  const survivalRate = totalCount > 0 ? Math.round((holdsCount / totalCount) * 100) : 88

  const allEvals = (decisions || []).flatMap((d) => d?.evaluation || [])
  const avgRisk = allEvals.length > 0 ? getAverageRisk(allEvals) : 3.8

  const handleUseTemplate = (tmpl) => {
    navigate('/decisions/new', { state: { template: tmpl } })
  }

  return (
    <main className="page stack-8">
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <div className="row row-gap-2" style={{ marginBottom: 16 }}>
            <span className="kicker kicker-accent">
              <span className="pulse-dot-accent" aria-hidden="true" />
              AI Decision Intelligence
            </span>
            <span className="text-muted" style={{ fontSize: 13 }}>
              Stress-test high-stakes choices
            </span>
          </div>

          <h1 className="hero-title">
            Think through the decision{' '}
            <span className="text-grad">before you make it.</span>
          </h1>

          <p className="hero-sub">
            FutureLens simulates alternative scenarios, scores trade-offs, and executes
            adversarial stress-tests on recommendations before they become expensive mistakes.
          </p>

          <div className="hero-cta">
            <Link to="/decisions/new">
              <Button variant="primary" size="lg">
                + Stress-Test a Decision →
              </Button>
            </Link>
            <Link to="/decisions">
              <Button variant="secondary" size="lg">
                Explore Archive
              </Button>
            </Link>
          </div>
        </div>

        {/* Hero Interactive Visual: Intelligence Pipeline */}
        <div className="flow-card">
          <div className="flow-card-header">
            <span className="flow-card-tag">INTELLIGENCE PIPELINE</span>
            <span className="flow-card-status">LangGraph Active</span>
          </div>

          <div className="flow-steps-pipeline">
            <div className="flow-step-item flow-step-q">
              <div className="flow-step-dot" />
              <div className="flow-step-text">
                <strong>Strategic Question</strong>
                <span>Goals & Boundaries</span>
              </div>
            </div>

            <div className="flow-connector-line" />

            <div className="flow-step-item flow-step-sim">
              <div className="flow-step-dot" />
              <div className="flow-step-text">
                <strong>Scenario Horizon</strong>
                <span>Plausible Futures & Scores</span>
              </div>
            </div>

            <div className="flow-connector-line" />

            <div className="flow-step-item flow-step-break">
              <div className="flow-step-dot" />
              <div className="flow-step-text">
                <strong>“Break My Decision”</strong>
                <span>Adversarial Stress-Test</span>
              </div>
            </div>

            <div className="flow-connector-line" />

            <div className="flow-step-item flow-step-rec">
              <div className="flow-step-dot" />
              <div className="flow-step-text">
                <strong>Executive Intelligence</strong>
                <span>Action Plan & Change Triggers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Decision Intelligence Pulse Metrics */}
      <section className="pulse-row">
        <div className="pulse-cell pulse-cell-accent">
          <div className="pulse-label">DECISIONS ANALYZED</div>
          <div className="pulse-value">{decisions === null ? '—' : totalCount}</div>
          <div className="pulse-sub">Simulated across organizations</div>
          <div className="pulse-delta pulse-delta-accent">Active Horizon</div>
        </div>

        <div className="pulse-cell pulse-cell-success">
          <div className="pulse-label">STRESS-TEST SURVIVAL RATE</div>
          <div className="pulse-value">{decisions === null ? '—' : `${survivalRate}%`}</div>
          <div className="pulse-sub">Recommendations that held up</div>
          <div className="pulse-delta pulse-delta-success">Adversarial Vetted</div>
        </div>

        <div className="pulse-cell pulse-cell-warning">
          <div className="pulse-label">AVERAGE RISK PROFILE</div>
          <div className="pulse-value">{decisions === null ? '—' : `${avgRisk}/10`}</div>
          <div className="pulse-sub">Composite scenario exposure</div>
          <div className="pulse-delta pulse-delta-warning">Controlled Downside</div>
        </div>

        <div className="pulse-cell pulse-cell-info">
          <div className="pulse-label">DECISION MEMORY</div>
          <div className="pulse-value">Persistent</div>
          <div className="pulse-sub">Cross-domain context retrieval</div>
          <div className="pulse-delta pulse-delta-info">RAG Enabled</div>
        </div>
      </section>

      {/* 3. How FutureLens Works (FTUX) */}
      <section className="ftux-section">
        <div className="section-head">
          <div>
            <span className="section-pill">Platform Capabilities</span>
            <h2 className="section-title-large">Why Decision Intelligence?</h2>
          </div>
          <span className="text-muted" style={{ fontSize: 13 }}>
            Beyond simple generative chat
          </span>
        </div>

        <div className="ftux-grid">
          <div className="ftux-card">
            <div className="ftux-icon-wrap icon-accent">🔮</div>
            <h3 className="ftux-card-title">Scenario Simulation</h3>
            <p className="ftux-card-desc">
              Instead of guessing a single path, FutureLens synthesizes multiple distinct scenarios
              and stress-tests each against your specific success criteria.
            </p>
          </div>

          <div className="ftux-card">
            <div className="ftux-icon-wrap icon-warning">⚔️</div>
            <h3 className="ftux-card-title">Adversarial Stress-Testing</h3>
            <p className="ftux-card-desc">
              The “Break My Decision” engine aggressively challenges recommendations, uncovering
              unverified assumptions and hidden failure modes.
            </p>
          </div>

          <div className="ftux-card">
            <div className="ftux-icon-wrap icon-info">🎯</div>
            <h3 className="ftux-card-title">Multi-Criteria Evaluation</h3>
            <p className="ftux-card-desc">
              Scores scenarios across Goal Alignment, Risk Exposure, and Real-world Feasibility
              with quantitative breakdown meters.
            </p>
          </div>

          <div className="ftux-card">
            <div className="ftux-icon-wrap icon-success">⚡</div>
            <h3 className="ftux-card-title">Decision Triggers</h3>
            <p className="ftux-card-desc">
              Defines explicit conditional signals that indicate when market shifts or new evidence
              mean you should pivot your decision.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Quick Decision Starter Templates */}
      <section className="templates-section">
        <div className="section-head">
          <div>
            <span className="section-pill">Instant Starters</span>
            <h2 className="section-title-large">Explore High-Stakes Decision Scenarios</h2>
          </div>
          <span className="text-muted" style={{ fontSize: 13 }}>
            Click to load into the AI workspace
          </span>
        </div>

        <div className="templates-grid">
          {STARTER_TEMPLATES.map((tmpl, i) => (
            <div
              key={i}
              className="template-card"
              onClick={() => handleUseTemplate(tmpl)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') handleUseTemplate(tmpl) }}
            >
              <div className="template-badge-row">
                <Badge tone="accent" size="sm">Template</Badge>
                <span className="template-arrow">Use Template →</span>
              </div>
              <h3 className="template-title">{tmpl.title}</h3>
              <p className="template-q">{tmpl.question}</p>
              <div className="template-goals-preview">
                <span className="text-muted" style={{ fontSize: 11 }}>Goals:</span>
                {tmpl.goals.map((g, idx) => (
                  <span key={idx} className="param-chip param-chip-success" style={{ fontSize: 11, padding: '2px 8px' }}>
                    {g}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Recent Decisions Grid */}
      <section className="recent-decisions-section">
        <div className="section-head">
          <div>
            <span className="section-pill">Recent Analyses</span>
            <h2 className="section-title-large">Decision Activity Stream</h2>
          </div>
          {decisions && decisions.length > 0 && (
            <Link to="/decisions" className="view-all-link">
              View all {decisions.length} decisions →
            </Link>
          )}
        </div>

        {error ? (
          <ErrorState
            title="Couldn’t load recent decisions"
            message={error.message}
            onRetry={load}
          />
        ) : decisions === null ? (
          <div className="grid-cards">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="dcard">
                <div className="skeleton" style={{ height: 16, width: '45%' }} />
                <div className="skeleton" style={{ height: 22, width: '85%', marginTop: 12 }} />
                <div className="skeleton" style={{ height: 14, width: '100%', marginTop: 12 }} />
                <div className="skeleton" style={{ height: 14, width: '70%', marginTop: 6 }} />
                <div className="skeleton" style={{ height: 12, width: '35%', marginTop: 16 }} />
              </div>
            ))}
          </div>
        ) : recent.length === 0 ? (
          <EmptyState
            title="No decisions analyzed yet"
            description="Stress-test your first high-stakes business or technical decision to see its full scenario intelligence report here."
            action={
              <Link to="/decisions/new">
                <Button variant="primary" size="md">
                  + Stress-Test a Decision
                </Button>
              </Link>
            }
          />
        ) : (
          <div className="grid-cards">
            {recent.map((d) => (
              <DecisionCard key={d._id} decision={d} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
