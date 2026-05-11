import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Moon, Sun, Info, ChevronRight } from 'lucide-react'
import { useDarkMode } from '../contexts/DarkModeContext'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { dark, toggleDark } = useDarkMode()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-gray-50 dark:bg-gray-950"
    >
      {/* Header */}
      <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center px-4 gap-3 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="font-bold text-text-dark dark:text-white text-base">Settings</h1>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-5">

        {/* Profile card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 flex items-center gap-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center shrink-0">
            <span className="text-white text-xl font-bold tracking-tight">MJ</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-text-dark dark:text-white text-base leading-tight">Mannan Jaffery</p>
            <p className="text-sm text-text-muted dark:text-gray-400 mt-0.5 truncate">abdulmannan5497@gmail.com</p>
            <span className="inline-block mt-1.5 text-[10px] font-semibold uppercase tracking-wide bg-surface dark:bg-primary/20 text-primary px-2 py-0.5 rounded-full border border-primary/20">
              Free Plan
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 shrink-0" />
        </div>

        {/* Preferences */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted dark:text-gray-500 px-1 mb-2">Preferences</p>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                {dark ? (
                  <Moon className="w-4 h-4 text-primary" />
                ) : (
                  <Sun className="w-4 h-4 text-primary" />
                )}
                <div>
                  <p className="text-sm font-medium text-text-dark dark:text-white">Dark Mode</p>
                  <p className="text-xs text-text-muted dark:text-gray-400">{dark ? 'On — dark theme active' : 'Off — using light theme'}</p>
                </div>
              </div>
              <button
                onClick={toggleDark}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  dark ? 'bg-primary' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    dark ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* App info */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-text-muted dark:text-gray-500 px-1 mb-2">About</p>
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Info className="w-4 h-4 text-primary" />
                <p className="text-sm font-medium text-text-dark dark:text-white">App Version</p>
              </div>
              <span className="text-sm text-text-muted dark:text-gray-400">1.0.0</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-primary rounded flex items-center justify-center shrink-0">
                  <span className="text-white text-[8px] font-bold">VH</span>
                </div>
                <p className="text-sm font-medium text-text-dark dark:text-white">Verdant Halal Finder</p>
              </div>
              <span className="text-xs text-text-muted dark:text-gray-500">Finland</span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  )
}
