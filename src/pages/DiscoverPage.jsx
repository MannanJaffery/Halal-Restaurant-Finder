import { useState, useMemo, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { List, Map as MapIcon, MapPin, X } from 'lucide-react'
import { useRestaurants } from '../hooks/useRestaurants'
import { useFavorites } from '../hooks/useFavorites'
import { useRecent } from '../hooks/useRecent'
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

const DEFAULT_LIST_WIDTH = 320

export default function DiscoverPage() {
  const { restaurants, loading, error } = useRestaurants()
  const { toggleFavorite, isFavorited } = useFavorites()
  const { recent, addRecent } = useRecent()

  const [searchQuery, setSearchQuery] = useState('')
  const [cuisineFilter, setCuisineFilter] = useState('')
  const [selected, setSelected] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [nearestIds, setNearestIds] = useState([])
  const [nearMeMsg, setNearMeMsg] = useState('')
  const [mobileTab, setMobileTab] = useState('list')
  const [activeNavTab, setActiveNavTab] = useState('Discover')
  const [hoveredRestaurant, setHoveredRestaurant] = useState(null)

  // Resizable panel (desktop only)
  const [listWidth, setListWidth] = useState(DEFAULT_LIST_WIDTH)
  const isResizing = useRef(false)

  const startResize = useCallback((e) => {
    isResizing.current = true
    const startX = e.clientX
    const startW = listWidth

    function onMove(ev) {
      if (!isResizing.current) return
      setListWidth(Math.min(560, Math.max(240, startW + (ev.clientX - startX))))
    }
    function onUp() {
      isResizing.current = false
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [listWidth])

  const nearestSet = useMemo(
    () => new Set(nearestIds.map(i => `${restaurants[i]?.name}|${restaurants[i]?.city}`)),
    [nearestIds, restaurants]
  )

  const cuisines = useMemo(
    () => [...new Set(restaurants.map(r => r.cuisine).filter(Boolean))].sort(),
    [restaurants]
  )

  const filtered = useMemo(() => {
    if (activeNavTab === 'Recent') return recent

    const q = searchQuery.toLowerCase()
    const base = restaurants.filter(r => {
      const matchesSearch = !q || r.name.toLowerCase().includes(q) || r.city.toLowerCase().includes(q)
      const matchesCuisine = !cuisineFilter || r.cuisine === cuisineFilter
      const matchesFavorites = activeNavTab !== 'Favorites' || isFavorited(r.name)
      return matchesSearch && matchesCuisine && matchesFavorites
    })

    // Sort nearest to top when Near Me is active
    if (nearestIds.length) {
      return [...base].sort((a, b) => {
        const ai = nearestIds.indexOf(restaurants.indexOf(a))
        const bi = nearestIds.indexOf(restaurants.indexOf(b))
        if (ai !== -1 && bi !== -1) return ai - bi
        if (ai !== -1) return -1
        if (bi !== -1) return 1
        return 0
      })
    }

    return base
  }, [restaurants, searchQuery, cuisineFilter, activeNavTab, isFavorited, recent, nearestIds])

  function handleMarkerClick(restaurant) {
    const originalIndex = restaurants.indexOf(restaurant)
    setSelected(restaurant)
    setSelectedIndex(originalIndex)
    setMobileTab('map')
  }

  function handleCardClick(r) {
    const i = restaurants.indexOf(r)
    setSelected(r)
    setSelectedIndex(i)
    addRecent(r)
  }

  function handleNearMe() {
    if (!navigator.geolocation) {
      setNearMeMsg('Geolocation is not supported by your browser.')
      return
    }
    setNearMeMsg('Detecting your location…')
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords
        const withDist = restaurants.map((r, i) => ({
          i,
          dist: haversineKm(latitude, longitude, parseFloat(r.lat), parseFloat(r.lng)),
        }))
        withDist.sort((a, b) => a.dist - b.dist)
        const top3 = withDist.slice(0, 3)
        setNearestIds(top3.map(x => x.i))
        const km = top3[0]?.dist
        const distStr = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(0)} km`
        setNearMeMsg(`Nearest restaurant is ${distStr} away — showing 3 closest`)
      },
      () => {
        setNearMeMsg('Could not get your location. Please allow location access.')
        setNearestIds([])
      }
    )
  }

  function clearNearMe() {
    setNearestIds([])
    setNearMeMsg('')
  }

  if (loading) {
    return (
      <div className="h-screen flex flex-col bg-white dark:bg-gray-950">
        <Navbar searchQuery="" onSearchChange={() => {}} onNearMe={() => {}} activeTab={activeNavTab} onTabChange={setActiveNavTab} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-text-muted dark:text-gray-400 text-sm">Loading restaurants…</p>
          </div>
        </div>
      </div>
    )
  }

  const listProps = {
    restaurants,
    filtered,
    cuisines,
    activeFilter: cuisineFilter,
    onFilterChange: setCuisineFilter,
    onCardClick: handleCardClick,
    nearestIds,
    searchQuery,
    onSearchChange: setSearchQuery,
    isFavorited,
    toggleFavorite,
    onCardHover: setHoveredRestaurant,
    onCardHoverEnd: () => setHoveredRestaurant(null),
    activeNavTab,
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-screen flex flex-col overflow-hidden bg-white dark:bg-gray-950"
    >
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNearMe={handleNearMe}
        activeTab={activeNavTab}
        onTabChange={setActiveNavTab}
      />

      {/* Near Me banner */}
      <AnimatePresence>
        {nearMeMsg && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden shrink-0"
          >
            <div className="flex items-center justify-between gap-2 px-4 py-2 bg-primary/10 dark:bg-primary/20 border-b border-primary/20 text-primary text-xs font-medium">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{nearMeMsg}</span>
              </div>
              {nearestIds.length > 0 && (
                <button onClick={clearNearMe} className="shrink-0 hover:opacity-70 transition-opacity">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-800 px-4 py-2 text-amber-700 dark:text-amber-400 text-xs text-center shrink-0">
          {error}
        </div>
      )}

      {/* Mobile tab switcher */}
      <div className="md:hidden flex border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0">
        <button
          onClick={() => setMobileTab('list')}
          className={`flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            mobileTab === 'list' ? 'border-primary text-primary' : 'border-transparent text-text-muted dark:text-gray-400'
          }`}
        >
          <List className="w-4 h-4" />
          Restaurants
        </button>
        <button
          onClick={() => setMobileTab('map')}
          className={`flex-1 py-2.5 text-sm font-medium flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            mobileTab === 'map' ? 'border-primary text-primary' : 'border-transparent text-text-muted dark:text-gray-400'
          }`}
        >
          <MapIcon className="w-4 h-4" />
          Map
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeNavTab} onTabChange={setActiveNavTab} />

        {/* MOBILE list — full width, no resize */}
        <div className={`${mobileTab === 'list' ? 'flex' : 'hidden'} md:hidden flex-col w-full overflow-hidden`}>
          <RestaurantList {...listProps} />
        </div>

        {/* DESKTOP list — resizable */}
        <div
          className="hidden md:flex flex-col shrink-0 border-r border-gray-100 dark:border-gray-800 overflow-hidden"
          style={{ width: listWidth }}
        >
          <RestaurantList {...listProps} />
        </div>

        {/* Resize handle — desktop only */}
        <div
          onMouseDown={startResize}
          className="hidden md:block w-1 cursor-col-resize bg-gray-100 dark:bg-gray-800 hover:bg-primary/40 active:bg-primary/60 transition-colors shrink-0"
        />

        {/* Map — mobile tab or desktop flex-1 */}
        <div className={`${mobileTab === 'map' ? 'flex' : 'hidden'} md:flex flex-1 overflow-hidden`}>
          <MapPanel
            restaurants={filtered}
            selected={selected}
            selectedIndex={selectedIndex}
            onMarkerClick={handleMarkerClick}
            onPopupClose={() => { setSelected(null); setSelectedIndex(null) }}
            hoveredRestaurant={hoveredRestaurant}
            nearestSet={nearestSet}
          />
        </div>
      </div>
    </motion.div>
  )
}
