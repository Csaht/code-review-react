// ─────────────────────────────────────────────────────────────────────────────
// components/layout/Sidebar.jsx
// ─────────────────────────────────────────────────────────────────────────────
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Users, BarChart3,
  Settings, Zap, Bell
} from 'lucide-react'
import { motion } from 'framer-motion'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/users',     icon: Users,           label: 'Users',    badge: '10' },
  { to: '/analytics', icon: BarChart3,       label: 'Analytics' },
  { to: '/contact-list', icon: BarChart3,    label: 'Contact list' },
]

const BOTTOM_NAV = [
  { to: '/settings',  icon: Settings,        label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark">Fr</div>
        <div>
          <div className="logo-name">FluxRecon</div>
          <div className="logo-tag">Analytics v1</div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">Main</div>
        {NAV.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" />
            {label}
            {badge && <span className="nav-badge">{badge}</span>}
          </NavLink>
        ))}

        <div className="nav-section-label" style={{ marginTop: 8 }}>System</div>
        {BOTTOM_NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User card */}
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar">PR</div>
          <div>
            <div className="user-name">Pratik R.</div>
            <div className="user-role">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
