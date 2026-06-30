// ─────────────────────────────────────────────────────────────────────────────
// pages/AnalyticsPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
import { useDashboard }  from '../hooks/useDashboard'
import {
  ResponsiveContainer, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts'
import { motion } from 'framer-motion'

const METRICS = [
  { key: 'revenue',  label: 'Revenue',  color: '#4F6EF7', fmt: v => `$${v.toLocaleString()}` },
  { key: 'sessions', label: 'Sessions', color: '#10B981', fmt: v => v.toLocaleString() },
  { key: 'users',    label: 'Users',    color: '#F59E0B', fmt: v => v.toLocaleString() },
]

export default function AnalyticsPage() {
  const { data, loading } = useDashboard()

  // Last 7 days only for bar chart
  const weekly = data?.series.slice(-7) ?? []

  return (
    <div>
      <div className="grid-3" style={{ marginBottom: 16 }}>
        {METRICS.map((m, i) => {
          const last = data?.series.slice(-1)[0]
          const prev = data?.series.slice(-2)[0]
          const delta = last && prev
            ? (((last[m.key] - prev[m.key]) / prev[m.key]) * 100).toFixed(1)
            : null
          return (
            <motion.div
              key={m.key}
              className="card"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="card-title">{m.label} (today)</div>
              <div className="card-value" style={{ color: m.color, fontSize: 24 }}>
                {loading ? '—' : m.fmt(last?.[m.key] ?? 0)}
              </div>
              {delta !== null && (
                <div style={{ fontSize: 12, color: Number(delta) >= 0 ? 'var(--color-green)' : 'var(--color-red)', marginTop: 4, fontWeight: 600 }}>
                  {Number(delta) >= 0 ? '▲' : '▼'} {Math.abs(delta)}% vs yesterday
                </div>
              )}
            </motion.div>
          )
        })}
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-title">Weekly Breakdown</div>
            <div className="section-sub">Grouped bars — last 7 days</div>
          </div>
        </div>
        {loading ? (
          <div className="skeleton" style={{ height: 280, borderRadius: 8 }} />
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weekly} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E7ED" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ border: '1px solid var(--color-border)', borderRadius: 10, fontSize: 12 }}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="sessions" name="Sessions" fill="#10B981" radius={[4,4,0,0]} />
              <Bar dataKey="users"    name="Users"    fill="#F59E0B" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
