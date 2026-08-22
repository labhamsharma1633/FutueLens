export default function EmptyState({
  title = 'No decisions found',
  description = 'Start by submitting a decision to analyze its scenarios and stress-test recommendations.',
  icon = null,
  action = null,
}) {
  return (
    <div className="state-box">
      <div className="state-icon" aria-hidden="true">
        {icon || (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        )}
      </div>
      <div className="state-title">{title}</div>
      {description && <div className="state-desc">{description}</div>}
      {action && <div className="state-action">{action}</div>}
    </div>
  )
}
