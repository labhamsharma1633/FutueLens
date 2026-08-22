import { NavLink, Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'

export default function Topbar() {
  return (
    <header className="topbar">
      <Link to="/" className="row row-gap-2 brand-mobile" aria-label="FutureLens Home">
        <div className="brand-mark">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M12 3a9 9 0 0 1 9 9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9z" />
            <path d="M12 8v8" />
            <path d="M8 12h8" />
          </svg>
        </div>
        <div className="brand-name" style={{ fontSize: 15 }}>FutureLens</div>
      </Link>

      <div className="topbar-nav">
        <NavLink to="/" end className={({ isActive }) => `nav-link nav-link-mobile${isActive ? ' active' : ''}`}>
          Overview
        </NavLink>
        <NavLink to="/decisions" className={({ isActive }) => `nav-link nav-link-mobile${isActive ? ' active' : ''}`}>
          Archive
        </NavLink>
        <Link to="/decisions/new">
          <Button variant="primary" size="xs">
            + New
          </Button>
        </Link>
      </div>
    </header>
  )
}
