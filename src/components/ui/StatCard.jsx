// ─────────────────────────────────────────────────────────────────────────────
// components/ui/StatCard.jsx  — Reusable KPI card
// ─────────────────────────────────────────────────────────────────────────────
import { TrendingUp, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function StatCard({ title, value, delta, prefix = '', suffix = '', index = 0 }) {
  const positive = delta >= 0

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0  }}
      transition={{ delay: index * 0.07, duration: 0.25 }}
    >
      <div className="card-title">{title}</div>
      <div className="card-value">
        {prefix}
        {typeof value === 'number' ? value.toLocaleString() : value}
        {suffix}
      </div>
      {delta !== undefined && (
        <div className={`card-delta ${positive ? 'up' : 'down'}`}>
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {positive ? '+' : ''}{delta}% vs last month
        </div>
      )}
    </motion.div>
  )
}
