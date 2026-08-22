import Button from './Button.jsx'

export default function ErrorState({
  title = 'Unable to load decision data',
  message = 'Please check your connection to the backend server and try again.',
  onRetry,
}) {
  return (
    <div className="state-box state-box-error">
      <div className="state-icon state-icon-danger" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <div className="state-title" style={{ color: 'var(--danger)' }}>{title}</div>
      <div className="state-desc">{message}</div>
      {onRetry && (
        <div className="state-action">
          <Button variant="secondary" size="sm" onClick={onRetry}>
            ↻ Retry Request
          </Button>
        </div>
      )}
    </div>
  )
}
