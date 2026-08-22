import { useState, useEffect } from 'react'
import Button from './Button.jsx'

export default function ErrorState({
  title = 'Unable to load decision data',
  message = 'Please check your connection to the backend server and try again.',
  onRetry,
  autoRetry = true,
}) {
  const isNetworkOrColdStart =
    typeof message === 'string' &&
    (message.toLowerCase().includes('network error') ||
      message.toLowerCase().includes('onrender.com') ||
      message.toLowerCase().includes('timed out') ||
      message.toLowerCase().includes('failed to fetch') ||
      message.toLowerCase().includes('502') ||
      message.toLowerCase().includes('503'))

  const [countdown, setCountdown] = useState(isNetworkOrColdStart && autoRetry ? 8 : 0)
  const [retrying, setRetrying] = useState(false)

  useEffect(() => {
    if (!isNetworkOrColdStart || !autoRetry || countdown <= 0 || !onRetry) return

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setRetrying(true)
          onRetry().finally?.(() => setRetrying(false))
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isNetworkOrColdStart, autoRetry, countdown, onRetry])

  const handleManualRetry = () => {
    setRetrying(true)
    if (onRetry) {
      Promise.resolve(onRetry()).finally(() => setRetrying(false))
    }
  }

  return (
    <div className={`state-box ${isNetworkOrColdStart ? 'state-box-coldstart' : 'state-box-error'}`}>
      <div
        className={`state-icon ${isNetworkOrColdStart ? 'state-icon-warning' : 'state-icon-danger'}`}
        aria-hidden="true"
      >
        {isNetworkOrColdStart ? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        ) : (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        )}
      </div>

      <div
        className="state-title"
        style={{ color: isNetworkOrColdStart ? 'var(--warning)' : 'var(--danger)' }}
      >
        {isNetworkOrColdStart ? 'Backend Server is Waking Up…' : title}
      </div>

      <div className="state-desc">
        {isNetworkOrColdStart ? (
          <>
            The API server (hosted on Render free tier) sleeps after inactivity and takes{' '}
            <strong>~30–45 seconds</strong> to wake up on first visit. Your data is safe.
          </>
        ) : (
          message
        )}
      </div>

      {isNetworkOrColdStart && (
        <div className="coldstart-hint">
          {countdown > 0 ? (
            <span className="coldstart-timer">
              Auto-reconnecting in <strong>{countdown}s</strong>…
            </span>
          ) : (
            <span className="coldstart-timer">Connecting to AI Engine…</span>
          )}
        </div>
      )}

      {onRetry && (
        <div className="state-action">
          <Button
            variant={isNetworkOrColdStart ? 'primary' : 'secondary'}
            size="sm"
            onClick={handleManualRetry}
            loading={retrying}
          >
            ↻ {isNetworkOrColdStart ? 'Wake Up Server & Retry Now' : 'Retry Request'}
          </Button>
        </div>
      )}
    </div>
  )
}
