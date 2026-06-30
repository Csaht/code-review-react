// ─────────────────────────────────────────────────────────────────────────────
// hooks/useDashboard.js — Generates chart data (simulates real API)
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { subDays, format } from 'date-fns'

function makeSeries(days = 30) {
  let base = 4000
  return Array.from({ length: days }, (_, i) => {
    base += (Math.random() - 0.45) * 400
    return {
      date:     format(subDays(new Date(), days - 1 - i), 'MMM d'),
      revenue:  Math.max(1200, Math.round(base)),
      sessions: Math.round(base / 4 + Math.random() * 200),
      users:    Math.round(base / 10 + Math.random() * 50),
    }
  })
}

const TRAFFIC = [
  { name: 'Organic',  value: 42, color: '#4F6EF7' },
  { name: 'Direct',   value: 28, color: '#10B981' },
  { name: 'Referral', value: 18, color: '#F59E0B' },
  { name: 'Social',   value: 12, color: '#8B5CF6' },
]

export function useDashboard() {
  const [data,    setData]    = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API delay
    const t = setTimeout(() => {
      setData({ series: makeSeries(30), traffic: TRAFFIC })
      setLoading(false)
    }, 700)
    return () => clearTimeout(t)
  }, [])

  return { data, loading }
}
