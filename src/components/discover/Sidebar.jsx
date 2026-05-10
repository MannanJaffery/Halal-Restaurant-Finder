import { Utensils, Building2, Heart, Settings, Plus } from 'lucide-react'

const NAV_ITEMS = [
  { icon: Utensils, label: 'Restaurants', active: true },
  { icon: Building2, label: 'Mosques' },
  { icon: Heart, label: 'Favorites' },
  { icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-16 lg:w-20 bg-surface border-r border-gray-100 py-4 items-center gap-1 shrink-0">
      <div className="flex-1 flex flex-col gap-1 w-full px-2">
        {NAV_ITEMS.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl transition-colors w-full ${
              active
                ? 'bg-primary text-white'
                : 'text-text-muted hover:bg-gray-100 hover:text-primary'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-[9px] font-medium leading-none hidden lg:block">{label}</span>
          </button>
        ))}
      </div>

      <button className="flex items-center justify-center gap-1 bg-primary text-white text-xs font-medium py-2 px-2 rounded-xl w-12 hover:bg-primary-hover transition-colors">
        <Plus className="w-3.5 h-3.5" />
      </button>
      <span className="text-[9px] text-text-muted mt-0.5 hidden lg:block">Add</span>
    </aside>
  )
}
