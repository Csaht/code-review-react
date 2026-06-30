// ─────────────────────────────────────────────────────────────────────────────
// pages/UsersPage.jsx
//
// Demonstrates: custom hook → Axios API call → TanStack Table → pagination
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Search, RefreshCw, UserPlus } from 'lucide-react'
import { useUsers }  from '../hooks/useUsers'
import UsersTable    from '../components/table/UsersTable'
import useAppStore   from '../store/useAppStore'

export default function UsersPage() {
  const { users, loading, error, refetch } = useUsers()
  const addToast   = useAppStore(s => s.addToast)
  const [filter, setFilter] = useState('')

  if (error) return (
    <div className="card" style={{ textAlign: 'center', padding: 40 }}>
      <div style={{ color: 'var(--color-red)', fontWeight: 600, marginBottom: 8 }}>
        Failed to load users
      </div>
      <div style={{ color: 'var(--color-text-muted)', fontSize: 13, marginBottom: 16 }}>{error}</div>
      <button className="btn btn-primary" onClick={refetch}>Try Again</button>
    </div>
  )

  return (
    <div>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div className="search-box" style={{ width: 280 }}>
          <Search size={14} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
          <input
            placeholder="Search users…"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => { refetch(); addToast('Users refreshed', 'success') }}
        >
          <RefreshCw size={13} /> Refresh
        </button>

        <button
          className="btn btn-primary"
          style={{ marginLeft: 'auto' }}
          onClick={() => addToast('Invite flow would open here', 'info')}
        >
          <UserPlus size={13} /> Invite User
        </button>
      </div>

      {/* Table or Skeleton */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 52, borderRadius: 8 }} />
          ))}
        </div>
      ) : (
        <UsersTable
          data={users}
          globalFilter={filter}
          setGlobalFilter={setFilter}
        />
      )}

      {/* Concept callout */}
      <div className="card mt-16" style={{ borderLeft: '3px solid var(--color-accent)', borderRadius: 'var(--radius-md)' }}>
        <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
          <strong>What's happening here:</strong> <code style={{ fontFamily: 'var(--font-mono)', background: 'var(--color-bg)', padding: '1px 5px', borderRadius: 4 }}>useUsers()</code> calls
          the JSONPlaceholder API via Axios and returns <code style={{ fontFamily: 'var(--font-mono)', background: 'var(--color-bg)', padding: '1px 5px', borderRadius: 4 }}>{'{ users, loading, error, refetch }'}</code>.
          TanStack Table consumes that array and handles sorting, filtering, and pagination headlessly.
        </div>
      </div>
    </div>
  )
}
