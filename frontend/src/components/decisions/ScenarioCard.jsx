import ScoreBar from './ScoreBar.jsx'

export default function ScenarioCard({ scenario, evaluation, isStrongest }) {
  return (
    <article
      className="card"
      style={{
        position: 'relative',
        borderColor: isStrongest ? 'var(--border-accent)' : 'var(--border)',
        boxShadow: isStrongest ? '0 0 0 1px var(--border-accent), var(--shadow-md)' : 'none',
      }}
    >
      {isStrongest && (
        <span
          aria-label="Strongest scenario"
          className="badge badge-accent"
          style={{ position: 'absolute', top: 14, right: 14 }}
        >
          Strongest
        </span>
      )}
      <h3 style={{ fontSize: 16, marginBottom: 6 }}>{scenario?.title || 'Scenario'}</h3>
      {scenario?.description && (
        <p className="dim" style={{ fontSize: 13 }}>{scenario.description}</p>
      )}
      {evaluation ? (
        <div className="stack-3" style={{ marginTop: 16 }}>
          <ScoreBar label="Goal Alignment" value={evaluation.goalAlignment} higherBetter />
          <ScoreBar label="Risk Level"     value={evaluation.riskLevel}     higherBetter={false} />
          <ScoreBar label="Feasibility"    value={evaluation.feasibility}    higherBetter />
          {evaluation.reasoning && (
            <p className="muted" style={{ fontSize: 12, marginTop: 4 }}>{evaluation.reasoning}</p>
          )}
        </div>
      ) : (
        <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>No evaluation available.</p>
      )}
    </article>
  )
}
