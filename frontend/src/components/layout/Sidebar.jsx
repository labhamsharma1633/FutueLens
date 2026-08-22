import { NavLink, Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'

const navItems = [
  { to: '/', label: 'Overview', icon: IconHome, end: true },
  { to: '/decisions', label: 'Decision Archive', icon: IconList, end: false },
  { to: '/decisions/new', label: 'AI Workspace', icon: IconSparkles, end: false },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Brand */}
      <Link to="/" className="brand" aria-label="FutureLens Home">
        <div className="brand-mark">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9z" />
            <path d="M12 8v8" />
            <path d="M8 12h8" />
          </svg>
        </div>
        <div className="brand-text">
          <span className="brand-name">FutureLens</span>
          <span className="brand-tag">Decision Intelligence</span>
        </div>
      </Link>

      {/* Quick CTA */}
      <div style={{ padding: '0 8px', marginBottom: 16 }}>
        <Link to="/decisions/new" style={{ display: 'block' }}>
          <Button variant="primary" size="sm" className="w-full" style={{ width: '100%', justifyContent: 'center' }}>
            + Stress-Test Decision
          </Button>
        </Link>
      </div>

      {/* Navigation */}
      <div className="nav-eyebrow">Workspace</div>
      <nav className="stack-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Status & Footer */}
      <div className="sidebar-footer">
        <div className="engine-status">
          <span className="status-pulse-dot" aria-hidden="true" />
          <div className="engine-status-text">
            <span className="engine-name">LangGraph Engine</span>
            <span className="engine-sub">Ready for analysis</span>
          </div>
        </div>
        <div className="sidebar-version">
          FutureLens v1.2 · Decision Intelligence
        </div>
      </div>
    </aside>
  )
}

function IconHome() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
}

function IconList() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  )
}

function IconSparkles() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 2l2.4 6.8L21 11.2l-5.6 4.4L17.2 22 12 18l-5.2 4 1.8-6.4L3 11.2l6.6-2.4L12 2z" />
    </svg>
  )
}
