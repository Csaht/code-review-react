// ─────────────────────────────────────────────────────────────────────────────
// pages/SettingsPage.jsx
//
// Demonstrates: controlled inputs, Zustand state update, toast feedback
// ─────────────────────────────────────────────────────────────────────────────
import { useState } from 'react'
import { Save, User, Bell, Shield } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import { motion } from 'framer-motion'

function SettingRow({ label, description, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 0', borderBottom: '1px solid var(--color-border)'
    }}>
      <div>
        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{label}</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>{description}</div>
      </div>
      {children}
    </div>
  )
}

function Toggle({ value, onChange }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: 40, height: 22, borderRadius: 20,
        background: value ? 'var(--color-accent)' : 'var(--color-border)',
        cursor: 'pointer', position: 'relative', transition: 'background 0.2s',
        flexShrink: 0,
      }}
    >
      <motion.div
        layout
        style={{
          width: 16, height: 16, borderRadius: '50%',
          background: '#fff', position: 'absolute',
          top: 3, left: value ? 21 : 3,
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </div>
  )
}

export default function SettingsPage() {
  const addToast = useAppStore(s => s.addToast)

  const [profile, setProfile] = useState({ name: 'Pratik R.', email: 'pratik@fluxrecon.io' })
  const [notifs,  setNotifs]  = useState({ email: true, push: false, weekly: true })

  const handleSave = () => {
    addToast('Settings saved successfully', 'success')
  }

  return (
    <div style={{ maxWidth: 680 }}>
      {/* Profile Section */}
      <motion.div className="card" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <User size={16} style={{ color: 'var(--color-accent)' }} />
          <div className="section-title">Profile</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
          {[
            { label: 'Display Name', key: 'name' },
            { label: 'Email',        key: 'email' },
          ].map(({ label, key }) => (
            <div key={key}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 6 }}>
                {label}
              </label>
              <input
                value={profile[key]}
                onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))}
                style={{
                  width: '100%', padding: '9px 12px',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 13, fontFamily: 'var(--font-sans)',
                  color: 'var(--color-text-primary)',
                  outline: 'none', background: 'var(--color-bg)',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Notifications Section */}
      <motion.div className="card mt-16"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Bell size={16} style={{ color: 'var(--color-accent)' }} />
          <div className="section-title">Notifications</div>
        </div>

        <SettingRow label="Email Alerts" description="Get notified by email for important events">
          <Toggle value={notifs.email} onChange={v => setNotifs(n => ({ ...n, email: v }))} />
        </SettingRow>
        <SettingRow label="Push Notifications" description="Browser push for real-time alerts">
          <Toggle value={notifs.push} onChange={v => setNotifs(n => ({ ...n, push: v }))} />
        </SettingRow>
        <SettingRow label="Weekly Summary" description="Receive a weekly performance digest">
          <Toggle value={notifs.weekly} onChange={v => setNotifs(n => ({ ...n, weekly: v }))} />
        </SettingRow>
      </motion.div>

      {/* Save */}
      <motion.div
        style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.16 }}
      >
        <button className="btn btn-primary" onClick={handleSave}>
          <Save size={13} /> Save Changes
        </button>
      </motion.div>
    </div>
  )
}
