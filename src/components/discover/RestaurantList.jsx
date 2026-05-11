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
  isFavorited,
  toggleFavorite,
  onCardHover,
  onCardHoverEnd,
  activeNavTab,
}) {
  const showFilters = activeNavTab !== 'Recent' && activeNavTab !== 'Favorites'

  return (
    <div className="flex flex-col h-full w-full bg-white dark:bg-gray-950 overflow-hidden">
      <div className="px-4 pt-4 pb-2 shrink-0">
        <h2 className="font-bold text-text-dark dark:text-white text-sm tracking-tight">
          {activeNavTab === 'Favorites' ? 'Saved Restaurants' : activeNavTab === 'Recent' ? 'Recently Viewed' : 'Halal Restaurants'}
        </h2>
        <p className="text-xs text-text-muted dark:text-gray-500 mt-0.5">{filtered.length} {filtered.length === 1 ? 'restaurant' : 'restaurants'}</p>
      </div>

      {/* Mobile search */}
      <div className="sm:hidden px-4 pb-2 shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search Finland..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-primary/30 dark:bg-gray-800 dark:text-white"
          />
        </div>
      </div>

      {showFilters && (
        <FilterBar cuisines={cuisines} activeFilter={activeFilter} onFilterChange={onFilterChange} />
      )}

      <div className="flex-1 overflow-y-auto pt-3 pb-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-text-muted dark:text-gray-500">
            <Search className="w-8 h-8 mb-2 opacity-30" />
            <p className="text-sm">{activeNavTab === 'Recent' ? 'No restaurants viewed yet' : 'No restaurants found'}</p>
          </div>
        ) : (
          filtered.map((r) => {
            const originalIndex = restaurants.findIndex(
              orig => orig.name === r.name && orig.city === r.city
            )
            return (
              <RestaurantCard
                key={`${r.name}-${r.city}`}
                restaurant={r}
                index={originalIndex === -1 ? 0 : originalIndex}
                isNearest={nearestIds.includes(originalIndex)}
                onClick={onCardClick}
                isFavorited={isFavorited}
                onToggleFavorite={toggleFavorite}
                onHover={onCardHover}
                onHoverEnd={onCardHoverEnd}
              />
            )
          })
        )}
      </div>
    </div>
  )
}
