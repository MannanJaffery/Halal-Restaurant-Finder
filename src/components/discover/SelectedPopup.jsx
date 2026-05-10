import { motion } from 'framer-motion'
import { Clock, Phone, Car, Navigation, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function SelectedPopup({ restaurant, index, onClose }) {
  const navigate = useNavigate()

  if (!restaurant) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.25 }}
      className="absolute top-4 right-4 z-[1000] w-64 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
    >
      <div className="bg-primary px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-white/70 text-[10px] uppercase tracking-wider font-medium">Selected Result</p>
          <p className="text-white font-bold text-sm leading-tight">{restaurant.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-white text-base">🍽️</span>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="px-4 py-3 space-y-2">
        {restaurant.hours && (
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">{restaurant.hours.split(',')[0]}</span>
          </div>
        )}
        {restaurant.phone && (
          <div className="flex items-center gap-2 text-xs text-text-muted">
            <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{restaurant.phone}</span>
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <Car className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>4 min • 1.2km</span>
        </div>
      </div>

      <div className="px-4 pb-4">
        <button
          onClick={() => navigate(`/restaurant/${index}`)}
          className="w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-medium py-2.5 rounded-xl hover:bg-primary-hover transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Get Directions
        </button>
      </div>
    </motion.div>
  )
}
