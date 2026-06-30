// ─────────────────────────────────────────────────────────────────────────────
// store/useAppStore.js  — Zustand global store
//
// CONCEPT: Zustand replaces Redux/Context for global state.
// You define state + actions together in one create() call.
// Components subscribe with: const count = useAppStore(s => s.count)
// Only re-renders when that slice changes.
// ─────────────────────────────────────────────────────────────────────────────
import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // ── UI state ──────────────────────────────────────────────────────────────
  sidebarOpen: true,
  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),

  // ── Toast notifications ───────────────────────────────────────────────────
  toasts: [],
  addToast: (message, type = 'info') => {
    const id = Date.now()
    set(s => ({ toasts: [...s.toasts, { id, message, type }] }))
    // Auto-dismiss after 3 s
    setTimeout(() => {
      set(s => ({ toasts: s.toasts.filter(t => t.id !== id) }))
    }, 3000)
  },
  removeToast: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })),

  // ── Dashboard stats (would normally come from API via useDashboard hook) ──
  stats: {
    revenue:  { value: 84320,  delta: +12.4 },
    users:    { value: 5241,   delta: +8.1  },
    sessions: { value: 18903,  delta: -3.2  },
    churn:    { value: 2.8,    delta: -0.4  },
  },

  // ── Active page meta (used by topbar) ─────────────────────────────────────
  pageTitle: 'Dashboard',
  setPageTitle: (title) => set({ pageTitle: title }),
}))

export default useAppStore
