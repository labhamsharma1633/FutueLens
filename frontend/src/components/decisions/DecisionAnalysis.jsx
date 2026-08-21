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
  if (!Array.isArray(evaluations)) return map
  // Prefer matching by scenarioTitle (stable across sessions).
  for (const ev of evaluations) {
    if (ev?.scenarioTitle) map.set(ev.scenarioTitle, ev)
  }
  // Fallback: by index for any without title match.
  return { byTitle: map, list: evaluations }
}

export default function DecisionAnalysis({ decision }) {
  if (!decision) return null

  const { scenarios, evaluation, finalInsight, challenge } = decision
  const scenarioList = Array.isArray(scenarios) ? scenarios : []
  const evalList = Array.isArray(evaluation) ? evaluation : []

  const { byTitle } = buildEvaluationIndex(evalList)
  // Also match by index as a fallback.
  const evalsByIndex = evalList

  // Find strongest scenario using evaluation scores.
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
    <div className="stack-8">
      <DecisionMeta decision={decision} />

      <RecommendationCard finalInsight={finalInsight} verdict={challenge?.verdict} />

      <section>
        <div className="row row-between" style={{ marginBottom: 12 }}>
          <div>
            <span className="section-title">Scenarios</span>
            <h2 style={{ fontSize: 20, marginTop: 4 }}>Generated Options</h2>
          </div>
          <span className="muted" style={{ fontSize: 12 }}>{scenarioList.length} scenarios</span>
        </div>

        {scenarioList.length === 0 ? (
          <div className="state-box">
            <div className="state-title">No scenarios generated</div>
            <div className="muted">The model did not return any scenarios for this decision.</div>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gap: 16,
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            }}
          >
            {scenarioList.map((sc, i) => {
              const ev = (sc?.title && byTitle.get(sc.title)) || evalsByIndex[i] || null
              return (
                <ScenarioCard
                  key={sc?._id || sc?.title || i}
                  scenario={sc}
                  evaluation={ev}
                  isStrongest={!!strongestTitle && strongestTitle === sc?.title}
                />
              )
            })}
          </div>
        )}
      </section>

      <ChallengePanel challenge={challenge} />

      <ChangeTriggers items={challenge?.whatWouldChangeRecommendation} />

      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        }}
      >
        <RiskList risks={finalInsight?.risks} />
        <TradeoffList tradeoffs={finalInsight?.keyTradeoffs} />
      </div>

      <NextSteps steps={finalInsight?.nextSteps} />
    </div>
  )
}
