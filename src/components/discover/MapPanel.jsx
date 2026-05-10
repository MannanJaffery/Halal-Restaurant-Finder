import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { AnimatePresence } from 'framer-motion'
import SelectedPopup from './SelectedPopup'

// Fix Leaflet default icon paths broken by Vite bundling
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const CUISINE_COLORS = {
  Turkish: '#e63946',
  Arab: '#f4a261',
  Pakistani: '#2a9d8f',
  Lebanese: '#e9c46a',
  Indian: '#e76f51',
  default: '#1B4332',
}

function makeIcon(color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">
      <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 22 14 22S28 23.333 28 14C28 6.268 21.732 0 14 0z"
        fill="${color}" stroke="white" stroke-width="2"/>
      <circle cx="14" cy="14" r="5" fill="white"/>
    </svg>`
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [28, 36],
    iconAnchor: [14, 36],
    popupAnchor: [0, -36],
  })
}

function FlyTo({ position }) {
  const map = useMap()
  useEffect(() => {
    if (position) {
      map.flyTo(position, 14, { duration: 1 })
    }
  }, [position, map])
  return null
}

export default function MapPanel({ restaurants, selected, selectedIndex, onMarkerClick, onPopupClose }) {
  const flyTarget = selected
    ? [parseFloat(selected.latitude), parseFloat(selected.longitude)]
    : null

  return (
    <div className="flex-1 relative">
      <MapContainer
        center={[64.96, 25.75]}
        zoom={6}
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {selected && <FlyTo position={flyTarget} />}

        {restaurants.map((r, i) => {
          const lat = parseFloat(r.latitude)
          const lng = parseFloat(r.longitude)
          if (isNaN(lat) || isNaN(lng)) return null
          const color = CUISINE_COLORS[r.cuisine] ?? CUISINE_COLORS.default
          return (
            <Marker
              key={`${r.name}-${i}`}
              position={[lat, lng]}
              icon={makeIcon(color)}
              eventHandlers={{ click: () => onMarkerClick(r, i) }}
            >
              <Popup>
                <strong>{r.name}</strong><br />{r.city}
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      <AnimatePresence>
        {selected && (
          <SelectedPopup
            key="popup"
            restaurant={selected}
            index={selectedIndex}
            onClose={onPopupClose}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
