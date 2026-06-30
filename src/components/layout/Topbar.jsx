// ─────────────────────────────────────────────────────────────────────────────
// components/layout/Topbar.jsx
// ─────────────────────────────────────────────────────────────────────────────
import { Bell, RefreshCw } from 'lucide-react'
import useAppStore from '../../store/useAppStore'

export default function Topbar({ title, subtitle }) {
  const addToast = useAppStore(s => s.addToast)

  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {subtitle && <div className="topbar-sub">{subtitle}</div>}
      </div>
      <div className="topbar-actions">
        <button
          className="btn btn-ghost"
          onClick={() => addToast('Data refreshed!', 'success')}
          title="Refresh"
        >
          <RefreshCw size={15} />
        </button>
        <button className="btn btn-ghost" title="Notifications">
          <Bell size={15} />
        </button>
      </div>
    </header>
  )
}
