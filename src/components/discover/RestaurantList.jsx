import { Search } from 'lucide-react'
import FilterBar from './FilterBar'
import RestaurantCard from './RestaurantCard'

export default function RestaurantList({
  restaurants,
  filtered,
  cuisines,
  activeFilter,
  onFilterChange,
  onCardClick,
  nearestIds,
  searchQuery,
  onSearchChange,
}) {
  return (
    <div className="flex flex-col w-full md:w-80 lg:w-96 shrink-0 border-r border-gray-100 bg-white overflow-hidden">
      <div className="px-4 pt-4 pb-2">
        <h2 className="font-bold text-text-dark text-base">Top Halal Restaurants</h2>
        <p className="text-xs text-text-muted mt-0.5">{filtered.length} restaurants found</p>
      </div>

      {/* Mobile search */}
      <div className="sm:hidden px-4 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search restaurants..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <FilterBar cuisines={cuisines} activeFilter={activeFilter} onFilterChange={onFilterChange} />

      <div className="flex-1 overflow-y-auto pt-3 pb-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted">
            <Search className="w-8 h-8 mb-2 opacity-30" />
            <p className="text-sm">No restaurants found</p>
          </div>
        ) : (
          filtered.map((r, i) => (
            <RestaurantCard
              key={`${r.name}-${r.city}`}
              restaurant={r}
              index={restaurants.indexOf(r)}
              isNearest={nearestIds.includes(restaurants.indexOf(r))}
              onClick={onCardClick}
            />
          ))
        )}
      </div>
    </div>
  )
}
