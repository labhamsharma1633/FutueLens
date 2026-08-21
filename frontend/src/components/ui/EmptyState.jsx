export default function EmptyState({ title = 'Nothing here yet', description, action }) {
  return (
    <div className="state-box">
      <div className="state-title">{title}</div>
      {description && <div className="muted" style={{ marginTop: 6 }}>{description}</div>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  )
}
