// ─────────────────────────────────────────────────────────────────────────────
// components/layout/AppShell.jsx
//
// CONCEPT: <Outlet /> is where React Router renders the matched child route.
// AppShell = persistent chrome (sidebar + topbar).
// Child pages only worry about their own content.
// ─────────────────────────────────────────────────────────────────────────────
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './Sidebar'
import Topbar  from './Topbar'
import ToastContainer from '../ui/ToastContainer'

const PAGE_META = {
  '/dashboard':  { title: 'Dashboard',  subtitle: 'Overview of your key metrics' },
  '/users':      { title: 'Users',      subtitle: 'Manage and explore user data' },
  '/analytics':  { title: 'Analytics',  subtitle: 'Deep-dive into performance' },
  '/settings':   { title: 'Settings',   subtitle: 'Configure your workspace' },
}

export default function AppShell() {
  const { pathname } = useLocation()
  const meta = PAGE_META[pathname] ?? { title: 'FluxRecon' }

  return (
    <div className="app-shell">
      <Sidebar />

      <div className="main-content">
        <Topbar title={meta.title} subtitle={meta.subtitle} />

        {/* AnimatePresence + motion.div gives page-transition animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            className="page-body"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>

      <ToastContainer />
    </div>
  )
}
