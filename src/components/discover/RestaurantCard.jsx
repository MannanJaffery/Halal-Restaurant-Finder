import { motion } from 'framer-motion'
import { Star, CheckCircle, MapPin } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CUISINE_IMAGES = {
  Turkish: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
  Arab: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
  Pakistani: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80',
  Lebanese: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  Indian: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
  default: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80',
}

const STATIC_RATING = 4.7

export default function RestaurantCard({ restaurant, index, isNearest, onClick }) {
  const navigate = useNavigate()
  const image = CUISINE_IMAGES[restaurant.cuisine] ?? CUISINE_IMAGES.default
  const isFullyHalal = restaurant.halal_status?.toLowerCase().includes('fully')

  function handleClick() {
    onClick?.(restaurant)
    navigate(`/restaurant/${index}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onClick={handleClick}
      className="cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 mx-4 mb-3"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {isFullyHalal && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-badge-green text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">
            <CheckCircle className="w-2.5 h-2.5" />
            VERIFIED HALAL
          </div>
        )}
        {!isFullyHalal && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-yellow-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">
            HALAL OPTIONS
          </div>
        )}
        {isNearest && (
          <div className="absolute top-3 left-3 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">
            NEAREST
          </div>
        )}
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-text-dark text-sm leading-tight">{restaurant.name}</h3>
          <div className="flex items-center gap-0.5 shrink-0 bg-amber-50 px-1.5 py-0.5 rounded-full">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span className="text-xs font-medium text-amber-600">{STATIC_RATING}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-3 h-3 text-text-muted shrink-0" />
          <p className="text-xs text-text-muted">{restaurant.cuisine} • {restaurant.city}</p>
        </div>

        <div className="flex gap-1.5 mt-2 flex-wrap">
          <span className="text-[10px] font-semibold uppercase tracking-wide bg-surface text-primary px-2 py-0.5 rounded-full border border-primary/20">
            {restaurant.cuisine}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-wide bg-gray-100 text-text-muted px-2 py-0.5 rounded-full">
            Dining
          </span>
        </div>
      </div>
    </motion.div>
  )
}
