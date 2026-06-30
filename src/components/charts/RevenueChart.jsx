// ─────────────────────────────────────────────────────────────────────────────
// components/charts/RevenueChart.jsx
//
// CONCEPT: Recharts wraps SVG charts in React components.
// ResponsiveContainer makes it fill its parent div automatically.
// ─────────────────────────────────────────────────────────────────────────────
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip
} from 'recharts'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="card" style={{ padding: '10px 14px', minWidth: 160, fontSize: 12 }}>
      <div style={{ color: 'var(--color-text-muted)', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>
          {p.name}: {p.dataKey === 'revenue' ? '$' : ''}{p.value.toLocaleString()}
        </div>
      ))}
    </div>
  )
}

export default function RevenueChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#4F6EF7" stopOpacity={0.18} />
            <stop offset="95%" stopColor="#4F6EF7" stopOpacity={0}    />
          </linearGradient>
          <linearGradient id="gradSessions" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="#10B981" stopOpacity={0.18} />
            <stop offset="95%" stopColor="#10B981" stopOpacity={0}    />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" stroke="#E4E7ED" vertical={false} />

        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          axisLine={false} tickLine={false}
          interval={4}
        />
        <YAxis
          tick={{ fontSize: 11, fill: '#9CA3AF' }}
          axisLine={false} tickLine={false}
          tickFormatter={v => `$${(v/1000).toFixed(0)}k`}
        />

        <Tooltip content={<CustomTooltip />} />

        <Area
          type="monotone"
          dataKey="revenue"
          name="Revenue"
          stroke="#4F6EF7"
          strokeWidth={2}
          fill="url(#gradRevenue)"
          dot={false}
          activeDot={{ r: 5, fill: '#4F6EF7' }}
        />
        <Area
          type="monotone"
          dataKey="sessions"
          name="Sessions"
          stroke="#10B981"
          strokeWidth={2}
          fill="url(#gradSessions)"
          dot={false}
          activeDot={{ r: 5, fill: '#10B981' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
