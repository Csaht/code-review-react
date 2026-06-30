// ─────────────────────────────────────────────────────────────────────────────
// components/ui/ToastContainer.jsx
// Reads toasts from Zustand and renders them with framer-motion.
// ─────────────────────────────────────────────────────────────────────────────
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle, AlertCircle, Info } from 'lucide-react'
import useAppStore from '../../store/useAppStore'

const ICONS = {
  success: <CheckCircle size={15} style={{ color: '#10B981' }} />,
  error:   <AlertCircle size={15} style={{ color: '#EF4444' }} />,
  info:    <Info        size={15} style={{ color: '#4F6EF7' }} />,
}

export default function ToastContainer() {
  const { toasts, removeToast } = useAppStore()

  return (
    <div className="toast-container">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            className="toast"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={() => removeToast(t.id)}
            style={{ cursor: 'pointer' }}
          >
            {ICONS[t.type] ?? ICONS.info}
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
