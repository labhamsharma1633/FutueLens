import Button from './Button.jsx'

export default function ErrorState({
  title = 'Something went wrong',
  message = 'Please try again.',
  onRetry,
}) {
  return (
    <div className="state-box">
      <div className="state-title" style={{ color: 'var(--danger)' }}>{title}</div>
      <div className="muted" style={{ marginTop: 6 }}>{message}</div>
      {onRetry && (
        <div style={{ marginTop: 16 }}>
          <Button variant="secondary" size="sm" onClick={onRetry}>Try again</Button>
        </div>
      )}
    </div>
  )
}
