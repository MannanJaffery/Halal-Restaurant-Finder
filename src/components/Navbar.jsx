import PropTypes from 'prop-types'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, Navigation, User, Sun, Moon } from 'lucide-react'
import { useDarkMode } from '../contexts/DarkModeContext'

const TABS = ['Discover', 'Favorites', 'Recent']

export default function Navbar({ searchQuery, onSearchChange, onNearMe, activeTab = 'Discover', onTabChange }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { dark, toggleDark } = useDarkMode()
  const isDetail = location.pathname.startsWith('/restaurant/')
  const isSettings = location.pathname === '/settings'

  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center px-4 gap-3 z-50 relative shadow-sm shrink-0">
      <Link to="/" className="flex items-center gap-2 min-w-fit">
        <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center shadow-sm">
          <span className="text-white text-xs font-bold">VH</span>
        </div>
        <span className="font-bold text-primary text-sm hidden sm:block tracking-tight">Verdant Halal</span>
      </Link>

      {!isDetail && !isSettings && (
        <nav className="flex items-center gap-0.5 ml-1">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => onTabChange?.(tab)}
              className={`px-2.5 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary rounded-none'
                  : 'text-text-muted dark:text-gray-400 hover:text-text-dark dark:hover:text-white rounded-full'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      )}

      <div className="flex-1" />

      {!isDetail && !isSettings && (
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Finland..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-sm border border-gray-200 dark:border-gray-700 rounded-full w-44 lg:w-52 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-gray-50 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400"
          />
        </div>
      )}

      {!isDetail && !isSettings && (
        <button
          onClick={onNearMe}
          className="flex items-center gap-1.5 bg-primary text-white text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-1.5 rounded-full hover:bg-primary-hover transition-colors shadow-sm"
        >
          <Navigation className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">Near Me</span>
        </button>
      )}

      {/* Dark mode toggle */}
      <button
        onClick={toggleDark}
        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark
          ? <Sun className="w-4 h-4 text-amber-400" />
          : <Moon className="w-4 h-4 text-gray-600" />
        }
      </button>

      <button
        onClick={() => navigate('/settings')}
        title="Settings & Profile"
        className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <User className="w-4 h-4 text-gray-600 dark:text-gray-300" />
      </button>
    </header>
  )
}

Navbar.propTypes = {
  searchQuery: PropTypes.string,
  onSearchChange: PropTypes.func,
  onNearMe: PropTypes.func,
  activeTab: PropTypes.string,
  onTabChange: PropTypes.func,
}
