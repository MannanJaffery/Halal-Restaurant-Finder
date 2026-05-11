import { motion } from 'framer-motion'
import { MapPin, Clock, Navigation, X, ExternalLink } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getHalalBadge } from '../../utils/halalBadge'

export default function SelectedPopup({ restaurant, index, onClose }) {
  const navigate = useNavigate()

  if (!restaurant) return null

  const badge = getHalalBadge(restaurant.halal_status)
  const address = [restaurant.address, restaurant.city, 'Finland'].filter(Boolean).join(', ')
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
  const hoursSnippet = restaurant.hours ? restaurant.hours.split(',')[0] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="absolute top-4 right-4 z-[1000] w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 z-10 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="px-4 pt-4 pb-3">
        {/* Name + badge */}
        <div className="pr-7 mb-2">
          <h3 className="font-bold text-text-dark text-sm leading-snug">{restaurant.name}</h3>
          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            {restaurant.cuisine && (
              <span className="text-[10px] font-bold uppercase tracking-wide bg-surface text-primary px-2 py-0.5 rounded-full border border-primary/20">
                {restaurant.cuisine}
              </span>
            )}
            <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${badge.chipClass}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`} />
              {badge.label}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="space-y-1.5">
          {restaurant.city && (
            <div className="flex items-start gap-2 text-xs text-text-muted">
              <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <span className="leading-snug">{restaurant.address ? `${restaurant.address}, ` : ''}{restaurant.city}</span>
            </div>
          )}
          {hoursSnippet && (
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">{hoursSnippet}</span>
            </div>
          )}
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={() => navigate(`/restaurant/${index}`)}
          className="flex-1 flex items-center justify-center gap-1.5 border border-primary text-primary text-xs font-semibold py-2.5 rounded-xl hover:bg-surface transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Details
        </button>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-primary-hover transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Directions
        </a>
      </div>
    </motion.div>
  )
}
