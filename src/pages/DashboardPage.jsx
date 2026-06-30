// ─────────────────────────────────────────────────────────────────────────────
// pages/DashboardPage.jsx
//
// Shows: stat cards, revenue chart, traffic chart
// Data comes from useDashboard() custom hook
// State lives in Zustand (stats)
// ─────────────────────────────────────────────────────────────────────────────
import useAppStore    from '../store/useAppStore'
import { useDashboard } from '../hooks/useDashboard'
import StatCard       from '../components/ui/StatCard'
import RevenueChart   from '../components/charts/RevenueChart'
import TrafficChart   from '../components/charts/TrafficChart'

function ChartSkeleton({ height = 240 }) {
  return (
    <div
      className="skeleton"
      style={{ height, borderRadius: 'var(--radius-lg)', width: '100%' }}
    />
  )
}

export default function DashboardPage() {
  const stats        = useAppStore(s => s.stats)
  const { data, loading } = useDashboard()
  const addToast     = useAppStore(s => s.addToast)

  return (
    <div>
      {/* ── KPI Row ── */}
      <div className="grid-4">
        <StatCard
          title="Total Revenue"
          value={stats.revenue.value}
          delta={stats.revenue.delta}
          prefix="$"
          index={0}
        />
        <StatCard
          title="Active Users"
          value={stats.users.value}
          delta={stats.users.delta}
          index={1}
        />
        <StatCard
          title="Sessions / Day"
          value={stats.sessions.value}
          delta={stats.sessions.delta}
          index={2}
        />
        <StatCard
          title="Churn Rate"
          value={stats.churn.value}
          delta={stats.churn.delta}
          suffix="%"
          index={3}
        />
      </div>

      {/* ── Charts Row ── */}
      <div className="grid-2 mt-16" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Revenue area chart */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="section-title">Revenue & Sessions</div>
              <div className="section-sub">Last 30 days</div>
            </div>
            <button
              className="btn btn-secondary"
              style={{ fontSize: 12 }}
              onClick={() => addToast('Exported to CSV!', 'success')}
            >
              Export
            </button>
          </div>
          {loading ? <ChartSkeleton /> : <RevenueChart data={data.series} />}
        </div>

        {/* Traffic donut */}
        <div className="card">
          <div className="section-header">
            <div>
              <div className="section-title">Traffic Sources</div>
              <div className="section-sub">This month</div>
            </div>
          </div>
          {loading ? <ChartSkeleton height={220} /> : <TrafficChart data={data.traffic} />}
        </div>
      </div>

      {/* ── Quick Info ── */}
      <div className="mt-16">
        <div className="card" style={{ background: 'var(--color-accent-light)', border: '1px solid #c7d3fd' }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-accent)', marginBottom: 6 }}>
            📚 Stack at a glance
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
            <strong>Routing:</strong> React Router DOM · <strong>State:</strong> Zustand ·
            <strong> HTTP:</strong> Axios (with interceptors) · <strong>Charts:</strong> Recharts ·
            <strong> Table:</strong> TanStack Table · <strong>Animation:</strong> Framer Motion ·
            <strong> Dates:</strong> date-fns · <strong>Icons:</strong> Lucide React
          </div>
        </div>
      </div>
    </div>
  )
}
