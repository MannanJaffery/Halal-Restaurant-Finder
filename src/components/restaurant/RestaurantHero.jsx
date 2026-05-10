import { Heart, Share2, Star, CheckCircle } from 'lucide-react'
import { useState } from 'react'

const CUISINE_IMAGES = {
  Turkish: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  Arab: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
  Pakistani: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80',
  Lebanese: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  Indian: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
  default: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
}

const STATIC_RATING = 4.8
const STATIC_REVIEWS = 124

export default function RestaurantHero({ restaurant }) {
  const [favorited, setFavorited] = useState(false)
  const image = CUISINE_IMAGES[restaurant.cuisine] ?? CUISINE_IMAGES.default
  const isFullyHalal = restaurant.halal_status?.toLowerCase().includes('fully')

  return (
    <div>
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <span className={`flex items-center gap-1 text-white text-[10px] font-bold px-2.5 py-1 rounded-full ${isFullyHalal ? 'bg-badge-green' : 'bg-yellow-500'}`}>
            {isFullyHalal && <CheckCircle className="w-3 h-3" />}
            {isFullyHalal ? 'VERIFIED HALAL' : 'HALAL OPTIONS'}
          </span>
          <span className="flex items-center gap-1 text-white text-xs font-medium">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {STATIC_RATING}
            <span className="text-white/70">({STATIC_REVIEWS} reviews)</span>
          </span>
        </div>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-2xl font-bold text-text-dark leading-tight">{restaurant.name}</h1>
          <div className="flex items-center gap-2 shrink-0 mt-1">
            <button
              onClick={() => setFavorited(f => !f)}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                favorited ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-red-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500' : ''}`} />
            </button>
            <button className="w-9 h-9 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1.5 text-sm text-text-muted">
          <span className="flex items-center gap-1">🍴 {restaurant.cuisine}</span>
          <span className="text-gray-300">•</span>
          <span className="flex items-center gap-1">💰 $$</span>
        </div>
      </div>
    </div>
  )
}
