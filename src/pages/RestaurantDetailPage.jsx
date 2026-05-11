import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import { useRestaurants } from '../hooks/useRestaurants'
import { useFavorites } from '../hooks/useFavorites'
import { useDarkMode } from '../contexts/DarkModeContext'
import Navbar from '../components/Navbar'
import RestaurantHero from '../components/restaurant/RestaurantHero'
import LocationCard from '../components/restaurant/LocationCard'
import HoursCard from '../components/restaurant/HoursCard'

// Fix Leaflet icon for Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function RestaurantDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { restaurants, loading } = useRestaurants()
  const { toggleFavorite, isFavorited } = useFavorites()
  const { dark } = useDarkMode()

  const tileUrl = dark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'

  if (loading) {
    return (
      <div className="h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  const restaurant = restaurants[parseInt(id)]

  if (!restaurant) {
    return (
      <div className="h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center text-text-muted">
          Restaurant not found.
        </div>
      </div>
    )
  }

  const lat = parseFloat(restaurant.lat)
  const lng = parseFloat(restaurant.lng)
  const hasCoords = !isNaN(lat) && !isNaN(lng)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="h-screen flex flex-col overflow-hidden"
    >
      <Navbar />

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Map — top strip on mobile, left panel on desktop */}
        <div className="h-48 md:h-auto w-full md:w-2/5 relative bg-gray-100 shrink-0">
          {hasCoords ? (
            <MapContainer
              center={[lat, lng]}
              zoom={14}
              className="w-full h-full"
              zoomControl={true}
            >
              <TileLayer
                key={tileUrl}
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url={tileUrl}
              />
              <Marker position={[lat, lng]} />
            </MapContainer>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-muted text-sm">
              No location data
            </div>
          )}
        </div>

        {/* Detail panel */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex-1 overflow-y-auto bg-white dark:bg-[#0a0f0c]"
        >
          {/* Back button */}
          <div className="sticky top-0 z-10 bg-white/90 dark:bg-[#19231e]/90 backdrop-blur-sm px-4 py-3 border-b border-gray-100 dark:border-[#1e2b24]">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-primary text-sm font-medium hover:text-primary-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to results
            </button>
          </div>

          <RestaurantHero
            restaurant={restaurant}
            isFavorited={isFavorited}
            onToggleFavorite={toggleFavorite}
          />

          <div className="px-5 pb-6 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <LocationCard restaurant={restaurant} />
              <HoursCard restaurant={restaurant} />
            </div>

            {restaurant.website && (
              <a
                href={restaurant.website}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-primary text-white font-medium text-sm py-3 rounded-2xl hover:bg-primary-hover transition-colors"
              >
                Visit Website
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
