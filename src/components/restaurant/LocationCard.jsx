import { MapPin, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

export default function LocationCard({ restaurant }) {
  const [copied, setCopied] = useState(false)

  const fullAddress = `${restaurant.address}, ${restaurant.city}, Finland`

  function handleCopy() {
    navigator.clipboard.writeText(fullAddress).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`

  return (
    <div className="bg-surface rounded-2xl p-4 border border-gray-100">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted mb-3">Location</p>

      <div className="flex items-start gap-2 mb-4">
        <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
        <p className="text-sm text-text-dark leading-snug">
          {restaurant.address},<br />{restaurant.city}, Finland
        </p>
      </div>

      <div className="flex gap-2">
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-white text-xs font-medium py-2 rounded-xl hover:bg-primary-hover transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Open in Maps
        </a>
        <button
          onClick={handleCopy}
          className="w-9 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
        >
          <Copy className="w-3.5 h-3.5 text-text-muted" />
        </button>
      </div>

      {copied && (
        <p className="text-[10px] text-badge-green text-center mt-2 font-medium">Address copied!</p>
      )}
    </div>
  )
}
