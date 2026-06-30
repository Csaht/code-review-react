// ─────────────────────────────────────────────────────────────────────────────
// hooks/useUsers.js  — Custom hook: data fetching pattern
//
// CONCEPT: Custom hooks extract logic from components.
// This hook manages loading/error/data states so every component
// that needs users doesn't repeat the same useEffect pattern.
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect, useCallback } from 'react'
import { fetchUsers } from '../services/api'

export function useUsers() {
  const [users,   setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchUsers()
      // Enrich mock data with extra fields for demo purposes
      const enriched = data.map(u => ({
        ...u,
        status:  Math.random() > 0.2 ? 'active' : 'inactive',
        role:    ['Admin','Editor','Viewer'][Math.floor(Math.random()*3)],
        joined:  new Date(Date.now() - Math.random() * 1e10).toISOString(),
        revenue: (Math.random() * 5000 + 500).toFixed(2),
      }))
      setUsers(enriched)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  return { users, loading, error, refetch: load }
}
