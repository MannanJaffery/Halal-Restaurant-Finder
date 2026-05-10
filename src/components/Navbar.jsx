import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Navigation, User } from 'lucide-react'

const TABS = ['Discover', 'Favorites', 'Recent']

export default function Navbar({ searchQuery, onSearchChange, onNearMe }) {
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('Discover')
  const isDetail = location.pathname.startsWith('/restaurant/')

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center px-4 gap-4 z-50 relative shadow-sm">
      <Link to="/" className="flex items-center gap-2 min-w-fit">
        <div className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
          <span className="text-white text-xs font-bold">VH</span>
        </div>
        <span className="font-bold text-primary text-sm hidden sm:block">Verdant Halal</span>
      </Link>

      {!isDetail && (
        <nav className="flex items-center gap-1 ml-2">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                activeTab === tab
                  ? 'text-primary border-b-2 border-primary rounded-none'
                  : 'text-text-muted hover:text-text-dark'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      )}

      <div className="flex-1" />

      {!isDetail && (
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Helsinki..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-sm border border-gray-200 rounded-full w-52 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-gray-50"
          />
        </div>
      )}

      {!isDetail && (
        <button
          onClick={onNearMe}
          className="flex items-center gap-1.5 bg-primary text-white text-sm font-medium px-3 py-1.5 rounded-full hover:bg-primary-hover transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Near Me</span>
        </button>
      )}

      <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors">
        <User className="w-4 h-4 text-gray-600" />
      </button>
    </header>
  )
}
