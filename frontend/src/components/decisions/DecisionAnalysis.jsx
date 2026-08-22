import DecisionMeta from './DecisionMeta.jsx'
import RecommendationCard from './RecommendationCard.jsx'
import ScenarioCard from './ScenarioCard.jsx'
import ChallengePanel from './ChallengePanel.jsx'
import ChangeTriggers from './ChangeTriggers.jsx'
import RiskList from './RiskList.jsx'
import TradeoffList from './TradeoffList.jsx'
import NextSteps from './NextSteps.jsx'
import { scoreScenario } from '../../utils/scoring.js'

function buildEvaluationIndex(evaluations) {
  const map = new Map()
  if (!Array.isArray(evaluations)) return { byTitle: map, list: [] }
  for (const ev of evaluations) {
    if (ev?.scenarioTitle) map.set(ev.scenarioTitle, ev)
  }
  return { byTitle: map, list: evaluations }
}

export default function DecisionAnalysis({ decision }) {
  if (!decision) return null

  const { scenarios, evaluation, finalInsight, challenge, status } = decision
  const scenarioList = Array.isArray(scenarios) ? scenarios : []
  const evalList = Array.isArray(evaluation) ? evaluation : []

  const { byTitle } = buildEvaluationIndex(evalList)
  const evalsByIndex = evalList

  // Rank scenarios to find the strongest candidate
  let strongestTitle = null
  let strongestScore = -Infinity
  scenarioList.forEach((sc, i) => {
    const ev = (sc?.title && byTitle.get(sc.title)) || evalsByIndex[i] || null
    const s = scoreScenario(ev)
    if (s > strongestScore) {
      strongestScore = s
      strongestTitle = sc?.title || null
    }
  })

  return (
    <div className="decision-report-stack">
      {/* 1. Executive Metadata Banner */}
      <DecisionMeta decision={decision} />

      {/* 2. Dominant Recommendation Card */}
      <RecommendationCard
        finalInsight={finalInsight}
        verdict={challenge?.verdict}
        status={status}
      />

      {/* 3. Scenario Landscape */}
      <section className="scenario-landscape-section">
        <div className="section-head">
          <div>
            <div className="row row-gap-2">
              <span className="section-pill">Simulation Horizon</span>
              <span className="text-muted" style={{ fontSize: 12 }}>
                {scenarioList.length} Options Generated
              </span>
            </div>
            <h2 className="section-title-large">Scenario Landscape & Multi-Criteria Evaluation</h2>
          </div>
          <span className="text-muted" style={{ fontSize: 13 }}>
            Evaluated on Alignment · Risk · Feasibility
          </span>
        </div>

        {scenarioList.length === 0 ? (
          <div className="state-box">
            <div className="state-title">No scenarios generated</div>
            <div className="state-desc">The simulation did not return alternative scenarios for this decision.</div>
          </div>
        ) : (
          <div className="scenario-cards-grid">
            {scenarioList.map((sc, i) => {
              const ev = (sc?.title && byTitle.get(sc.title)) || evalsByIndex[i] || null
              return (
                <ScenarioCard
                  key={sc?._id || sc?.title || i}
                  scenario={sc}
                  evaluation={ev}
                  isStrongest={!!strongestTitle && strongestTitle === sc?.title}
                  index={i}
                />
              )
            })}
          </div>
        )}
      </section>

      {/* 4. Adversarial Challenge & Assumption Audit ("Break My Decision") */}
      <ChallengePanel challenge={challenge} />

      {/* 5. Decision Change Triggers (Conditional Monitoring) */}
      <ChangeTriggers items={challenge?.whatWouldChangeRecommendation} />

      {/* 6. Risks & Strategic Tradeoffs Matrix */}
      <div className="rt-dual-grid">
        <RiskList risks={finalInsight?.risks} />
        <TradeoffList tradeoffs={finalInsight?.keyTradeoffs} />
      </div>

      {/* 7. Action Plan & Implementation Roadmap */}
      <NextSteps steps={finalInsight?.nextSteps} />

      {/* 8. Organizational Memory Intelligence Context */}
      <MemoryContextSection decision={decision} />
    </div>
  )
}

function MemoryContextSection({ decision }) {
  const domains = decision?.inferredDomains || []
  const expertise = decision?.requiredExpertise || []

  return (
    <section className="memory-section-card">
      <div className="memory-header">
        <div className="row row-gap-2">
          <span className="memory-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            Organizational Memory
          </span>
          <span className="text-muted" style={{ fontSize: 12 }}>Cognitive Context Retrieval</span>
        </div>
        <h3 className="memory-title">How Historical Context & Memory Informed This Synthesis</h3>
      </div>
      <p className="memory-desc">
        FutureLens retrieved historical decision patterns across{' '}
        <strong className="text-accent">{domains.join(', ') || 'strategic business domains'}</strong>{' '}
        and applied expertise vectors in{' '}
        <strong className="text-accent">{expertise.join(', ') || 'operations and risk management'}</strong>{' '}
        to prevent previously documented failure patterns.
      </p>
    </section>
  )
}
