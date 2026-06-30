// ─────────────────────────────────────────────────────────────────────────────
// App.jsx  — Root: sets up React Router + layout shell
// ─────────────────────────────────────────────────────────────────────────────
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import DashboardPage from './pages/DashboardPage'
import UsersPage     from './pages/UsersPage'
import AnalyticsPage from './pages/AnalyticsPage'
import SettingsPage  from './pages/SettingsPage'
import ContactList from './components/Contact/list/contactList'
import ContactForm from './components/Contact/form'

export default function App() {
  return (
    // BrowserRouter wraps the whole app so every component can use
    // useNavigate, useLocation, Link, etc.
    <BrowserRouter>
      <Routes>
        {/* AppShell is the persistent sidebar + topbar wrapper.
            All child routes render inside it via <Outlet />. */}
        <Route path="/" element={<AppShell />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"  element={<DashboardPage />} />
          <Route path="users"      element={<UsersPage />} />
          <Route path="analytics"  element={<AnalyticsPage />} />
          <Route path="settings"   element={<SettingsPage />} />
          
          <Route path="contact-list"    element={<ContactList />} />
          <Route path="add-contact"     element={<ContactForm />} />
          <Route path="edit-contact/:id" element={<ContactForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
