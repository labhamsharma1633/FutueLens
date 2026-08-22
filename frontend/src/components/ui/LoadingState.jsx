import { useState, useEffect } from 'react'

export function Skeleton({ height = 16, width = '100%', radius = 8, style = {} }) {
  return (
    <div
      className="skeleton"
      style={{ height, width, borderRadius: radius, ...style }}
    />
  )
}

export function SkeletonText({ lines = 3, lastWidth = '60%' }) {
  return (
    <div className="stack stack-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={12}
          width={i === lines - 1 ? lastWidth : '100%'}
        />
      ))}
    </div>
  )
}

export default function LoadingState({
  label = 'Synthesizing decision intelligence…',
  description,
  children,
}) {
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="state-box">
      <div className="state-spinner" aria-hidden="true" />
      <div className="state-title" style={{ marginTop: 14 }}>
        {label}
      </div>

      {description ? (
        <div className="state-desc" style={{ marginTop: 6 }}>
          {description}
        </div>
      ) : elapsed >= 4 ? (
        <div className="state-desc" style={{ marginTop: 6, color: 'var(--text-muted)' }}>
          {elapsed >= 10
            ? 'Backend is warming up (Render free tier can take ~30s to spin up on first request)…'
            : 'Processing decision models…'}
        </div>
      ) : null}

      {children}
    </div>
  )
}
