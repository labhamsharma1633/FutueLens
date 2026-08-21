import { NavLink } from 'react-router-dom'

export default function Topbar() {
  return (
    <div className="topbar">
      <div className="row row-gap-2">
        <div className="brand-mark">FL</div>
        <div className="brand-name">FutureLens</div>
      </div>
      <div className="topbar-nav">
        <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Dashboard</NavLink>
        <NavLink to="/decisions" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Decisions</NavLink>
        <NavLink to="/decisions/new" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>New</NavLink>
      </div>
    </div>
  )
}
