import { Heart, Share2, Star, CheckCircle, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { useState, useEffect, useCallback } from 'react'
import { getHalalBadge } from '../../utils/halalBadge'

const CUISINE_IMAGE_POOLS = {
  Turkish: [
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80',
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
  ],
  Pakistani: [
    'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80',
    'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&q=80',
    'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=80',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80',
  ],
  Indian: [
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
    'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=800&q=80',
  ],
  Lebanese: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    'https://images.unsplash.com/photo-1561626423-a51b45aef0a1?w=800&q=80',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
  ],
  Arab: [
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80',
    'https://images.unsplash.com/photo-1590846083693-8c4959f1c8b7?w=800&q=80',
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
  ],
  Syrian: [
    'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800&q=80',
  ],
  Bangladeshi: [
    'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&q=80',
    'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80',
  ],
  default: [
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&q=80',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  ],
}

const STATIC_RATING = 4.8
const STATIC_REVIEWS = 124

export default function RestaurantHero({ restaurant, isFavorited, onToggleFavorite }) {
  const images = CUISINE_IMAGE_POOLS[restaurant.cuisine] ?? CUISINE_IMAGE_POOLS.default
  const [slide, setSlide] = useState(0)
  const [shareLabel, setShareLabel] = useState(null)
  const badge = getHalalBadge(restaurant.halal_status)
  const favorited = isFavorited?.(restaurant.name) ?? false

  const prev = useCallback(() => setSlide(s => (s - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() => setSlide(s => (s + 1) % images.length), [images.length])

  async function handleShare() {
    const url = window.location.href
    const shareData = {
      title: restaurant.name,
      text: `Check out ${restaurant.name} — a halal restaurant in ${restaurant.city}, Finland`,
      url,
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
        setShareLabel('Shared!')
      } catch {
        // user cancelled — do nothing
        return
      }
    } else {
      await navigator.clipboard.writeText(url)
      setShareLabel('Copied!')
    }
    setTimeout(() => setShareLabel(null), 2000)
  }

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prev, next])

  return (
    <div>
      {/* Carousel */}
      <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${restaurant.name} ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-400 ${
              i === slide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Arrow buttons */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`rounded-full transition-all duration-200 ${
                i === slide ? 'w-5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Slide counter */}
        <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
          {slide + 1} / {images.length}
        </div>

        {/* Halal + rating overlay */}
        <div className="absolute bottom-3 left-4 flex items-center gap-2">
          <span className={`flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${badge.overlayClass}`}>
            {badge.showCheck && <CheckCircle className="w-3 h-3" />}
            {badge.label}
          </span>
          <span className="flex items-center gap-1 text-white text-xs font-medium">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {STATIC_RATING}
            <span className="text-white/70">({STATIC_REVIEWS})</span>
          </span>
        </div>
      </div>

      {/* Info section */}
      <div className="px-5 py-4 dark:bg-gray-950">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-text-dark dark:text-white leading-tight">{restaurant.name}</h1>
            <span className={`inline-flex items-center gap-1 mt-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full ${badge.chipClass}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`} />
              {badge.label}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0 mt-1">
            <button
              onClick={() => onToggleFavorite?.(restaurant.name)}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                favorited ? 'bg-red-50 border-red-200 text-red-500' : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 hover:text-red-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-red-500' : ''}`} />
            </button>
            <div className="relative">
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-primary dark:hover:text-primary transition-colors"
              >
                {shareLabel ? <Check className="w-4 h-4 text-primary" /> : <Share2 className="w-4 h-4" />}
              </button>
              {shareLabel && (
                <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 dark:bg-gray-700 text-white text-[10px] font-medium px-2 py-1 rounded-md pointer-events-none">
                  {shareLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 text-sm text-text-muted dark:text-gray-400">
          {restaurant.cuisine && <span>🍴 {restaurant.cuisine}</span>}
          {restaurant.cuisine && <span className="text-gray-300 dark:text-gray-600">•</span>}
          <span>💰 $$</span>
        </div>
      </div>
    </div>
  )
}
