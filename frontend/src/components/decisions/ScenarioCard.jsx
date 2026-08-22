import ScoreBar from './ScoreBar.jsx'
import Badge from '../ui/Badge.jsx'
import { computeScenarioRobustness } from '../../utils/scoring.js'

export default function ScenarioCard({ scenario, evaluation, isStrongest, index = 0 }) {
  const robustness = evaluation ? computeScenarioRobustness(evaluation) : null

  return (
    <article
      className={`scenario-branch-card ${isStrongest ? 'scenario-branch-strongest' : ''}`}
    >
      {/* Header */}
      <div className="scenario-card-top">
        <div className="row row-gap-2">
          <span className="scenario-index">Option {String.fromCharCode(65 + index)}</span>
          {isStrongest && (
            <Badge tone="accent" size="sm" pulse>
              ★ Strongest Option
            </Badge>
          )}
        </div>
        {robustness !== null && (
          <div className="scenario-robustness-badge">
            <span className="text-muted" style={{ fontSize: 11 }}>Fit</span>
            <span className="scenario-robustness-num">{robustness}%</span>
          </div>
        )}
      </div>

      <h3 className="scenario-title">{scenario?.title || 'Scenario Option'}</h3>

      {scenario?.description && (
        <p className="scenario-desc">{scenario.description}</p>
      )}

      {evaluation ? (
        <div className="scenario-metrics-stack">
          <ScoreBar
            label="Goal Alignment"
            value={evaluation.goalAlignment}
            higherBetter={true}
            compact
          />
          <ScoreBar
            label="Risk Level"
            value={evaluation.riskLevel}
            higherBetter={false}
            compact
          />
          <ScoreBar
            label="Feasibility"
            value={evaluation.feasibility}
            higherBetter={true}
            compact
          />

          {evaluation.reasoning && (
            <div className="scenario-eval-note">
              <span className="eval-note-icon">💡</span>
              <p className="eval-note-text">{evaluation.reasoning}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="scenario-no-eval">
          <span className="text-muted">Evaluation metrics pending synthesis.</span>
        </div>
      )}
    </article>
  )
}
