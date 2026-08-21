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

export default function LoadingState({ label = 'Loading…', children }) {
  return (
    <div className="state-box">
      <div className="state-title">{label}</div>
      {children}
    </div>
  )
}
