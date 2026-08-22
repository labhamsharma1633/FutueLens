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

export default function LoadingState({ label = 'Synthesizing decision intelligence…', children }) {
  return (
    <div className="state-box">
      <div className="state-spinner" aria-hidden="true" />
      <div className="state-title" style={{ marginTop: 14 }}>{label}</div>
      {children}
    </div>
  )
}
