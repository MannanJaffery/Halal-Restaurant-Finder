import { motion } from 'framer-motion'
import { Star, CheckCircle, MapPin, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getHalalBadge } from '../../utils/halalBadge'

function nameHash(name) {
  return name.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
}

const CUISINE_IMAGE_POOLS = {
  Turkish: [
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80',
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
  ],
  Pakistani: [
    'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500&q=80',
    'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500&q=80',
    'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=500&q=80',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80',
  ],
  Indian: [
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
    'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500&q=80',
  ],
  Lebanese: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    'https://images.unsplash.com/photo-1561626423-a51b45aef0a1?w=500&q=80',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80',
    'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80',
  ],
  Arab: [
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80',
    'https://images.unsplash.com/photo-1590846083693-8c4959f1c8b7?w=500&q=80',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
  ],
  Syrian: [
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500&q=80',
  ],
  Bangladeshi: [
    'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80',
    'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=500&q=80',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&q=80',
  ],
  default: [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=500&q=80',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80',
  ],
}

const STATIC_RATING = 4.7

export default function RestaurantCard({ restaurant, index, isNearest, onClick, isFavorited, onToggleFavorite, onHover, onHoverEnd }) {
  const navigate = useNavigate()
  const pool = CUISINE_IMAGE_POOLS[restaurant.cuisine] ?? CUISINE_IMAGE_POOLS.default
  const image = pool[nameHash(restaurant.name) % pool.length]
  const badge = getHalalBadge(restaurant.halal_status)
  const animDelay = Math.min(index * 0.04, 0.4)
  const favorited = isFavorited?.(restaurant.name) ?? false

  function handleClick() {
    onClick?.(restaurant)
    navigate(`/restaurant/${index}`)
  }

  function handleHeartClick(e) {
    e.stopPropagation()
    onToggleFavorite?.(restaurant.name)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: animDelay }}
      onClick={handleClick}
      onMouseEnter={() => onHover?.(restaurant)}
      onMouseLeave={() => onHoverEnd?.()}
      className="touch-manipulation cursor-pointer bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg dark:hover:shadow-gray-900 transition-all duration-200 border border-gray-100 dark:border-gray-800 mx-4 mb-3 hover:-translate-y-0.5"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={image}
          alt={restaurant.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {/* Halal badge overlay */}
        <div className={`absolute top-3 right-3 flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full shadow-md ${badge.overlayClass}`}>
          {badge.showCheck && <CheckCircle className="w-2.5 h-2.5" />}
          {badge.label}
        </div>

        {isNearest && (
          <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-md">
            NEAREST
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-text-dark dark:text-white text-sm leading-snug">{restaurant.name}</h3>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleHeartClick}
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                favorited ? 'text-red-500' : 'text-gray-300 dark:text-gray-600 hover:text-red-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-red-500' : ''}`} />
            </button>
            <div className="flex items-center gap-0.5 bg-amber-50 dark:bg-amber-900/30 px-1.5 py-0.5 rounded-full">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">{STATIC_RATING}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-3 h-3 text-text-muted shrink-0" />
          <p className="text-xs text-text-muted dark:text-gray-400 truncate">
            {restaurant.cuisine ? `${restaurant.cuisine} · ` : ''}{restaurant.city}
          </p>
        </div>

        {/* Bottom chips */}
        <div className="flex gap-1.5 mt-2.5 flex-wrap items-center">
          {restaurant.cuisine && (
            <span className="text-[10px] font-bold uppercase tracking-wide bg-surface dark:bg-primary/20 text-primary px-2 py-0.5 rounded-full border border-primary/20">
              {restaurant.cuisine}
            </span>
          )}
          <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${badge.chipClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`} />
            {badge.label}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
