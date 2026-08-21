export default function Badge({ tone = 'neutral', children, className = '' }) {
  const cls = `badge badge-${tone} ${className}`.trim()
  return <span className={cls}>{children}</span>
}
