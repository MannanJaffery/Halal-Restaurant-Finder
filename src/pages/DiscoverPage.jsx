import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useRestaurants } from '../hooks/useRestaurants'
import Navbar from '../components/Navbar'
import Sidebar from '../components/discover/Sidebar'
import RestaurantList from '../components/discover/RestaurantList'
import MapPanel from '../components/discover/MapPanel'

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function DiscoverPage() {
  const { restaurants, loading, error } = useRestaurants()
  const [searchQuery, setSearchQuery] = useState('')
  const [cuisineFilter, setCuisineFilter] = useState('')
  const [selected, setSelected] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [nearestIds, setNearestIds] = useState([])

  const cuisines = useMemo(
    () => [...new Set(restaurants.map(r => r.cuisine).filter(Boolean))].sort(),
    [restaurants]
  )

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase()
    return restaurants.filter(r => {
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q)
      const matchesCuisine = !cuisineFilter || r.cuisine === cuisineFilter
      return matchesSearch && matchesCuisine
    })
  }, [restaurants, searchQuery, cuisineFilter])

  function handleMarkerClick(restaurant, index) {
    setSelected(restaurant)
    setSelectedIndex(index)
  }

  function handleNearMe() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords
      const withDist = restaurants.map((r, i) => ({
        i,
        dist: haversineKm(latitude, longitude, parseFloat(r.latitude), parseFloat(r.longitude)),
      }))
      withDist.sort((a, b) => a.dist - b.dist)
      setNearestIds(withDist.slice(0, 3).map(x => x.i))
    })
  }

  if (loading) {
    return (
      <div className="h-screen flex flex-col">
        <Navbar searchQuery="" onSearchChange={() => {}} onNearMe={() => {}} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-text-muted text-sm">Loading restaurants…</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-screen flex flex-col overflow-hidden"
    >
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNearMe={handleNearMe}
      />

      {error && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-amber-700 text-xs text-center">
          {error}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <RestaurantList
          restaurants={restaurants}
          filtered={filtered}
          cuisines={cuisines}
          activeFilter={cuisineFilter}
          onFilterChange={setCuisineFilter}
          onCardClick={(r) => {
            const i = restaurants.indexOf(r)
            setSelected(r)
            setSelectedIndex(i)
          }}
          nearestIds={nearestIds}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <MapPanel
          restaurants={filtered}
          selected={selected}
          selectedIndex={selectedIndex}
          onMarkerClick={handleMarkerClick}
          onPopupClose={() => { setSelected(null); setSelectedIndex(null) }}
        />
      </div>
    </motion.div>
  )
}
