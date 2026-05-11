import { Utensils, Heart, Clock, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const NAV_ITEMS = [
  { icon: Utensils, label: 'Restaurants', tab: 'Discover' },
  { icon: Heart,    label: 'Favorites',   tab: 'Favorites' },
  { icon: Clock,    label: 'Recent',      tab: 'Recent' },
]

export default function Sidebar({ activeTab, onTabChange }) {
  const navigate = useNavigate()

  return (
    <aside className="hidden md:flex flex-col w-16 lg:w-20 shrink-0 border-r border-gray-100 dark:border-gray-800 py-4 items-center gap-1 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="flex-1 flex flex-col gap-1 w-full px-2">
        {NAV_ITEMS.map(({ icon: Icon, label, tab }) => {
          const active = activeTab === tab
          return (
            <button
              key={label}
              onClick={() => onTabChange?.(tab)}
              title={label}
              className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl transition-all duration-200 w-full group ${
                active
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-text-muted dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-primary'
              }`}
            >
              <Icon className={`w-4 h-4 transition-transform duration-200 ${active ? '' : 'group-hover:scale-110'}`} />
              <span className={`text-[9px] font-semibold leading-none hidden lg:block tracking-wide ${active ? 'text-white' : ''}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Settings at bottom */}
      <div className="w-full px-2 pb-1">
        <button
          onClick={() => navigate('/settings')}
          title="Settings"
          className="flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl transition-all duration-200 w-full text-text-muted dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-primary group"
        >
          <Settings className="w-4 h-4 transition-transform duration-200 group-hover:rotate-45" />
          <span className="text-[9px] font-semibold leading-none hidden lg:block tracking-wide">Settings</span>
        </button>
      </div>
    </aside>
  )
}
