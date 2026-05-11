/* eslint-disable react/prop-types */
import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { AnimatePresence } from 'framer-motion'
import SelectedPopup from './SelectedPopup'
import { useDarkMode } from '../../contexts/DarkModeContext'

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
  Syrian: '#9b5de5',
  Bangladeshi: '#00bbf9',
  default: '#1B4332',
}

function makeIcon(color, isSelected, isHovered, isNearest) {
  const size = isSelected ? 34 : isHovered ? 32 : 28
  const height = isSelected ? 44 : isHovered ? 42 : 36

  const pulseRing = isHovered && !isSelected
    ? `<circle cx="14" cy="14" r="13" fill="none" stroke="${color}" stroke-width="2.5" opacity="0.45"/>`
    : ''

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${height}" viewBox="0 0 28 36">
      ${pulseRing}
      <path d="M14 0C6.268 0 0 6.268 0 14c0 9.333 14 22 14 22S28 23.333 28 14C28 6.268 21.732 0 14 0z"
        fill="${color}" stroke="white" stroke-width="${isSelected || isHovered ? '2.5' : '2'}"/>
      <circle cx="14" cy="14" r="5" fill="white"/>
    </svg>`

  const pings = isNearest && !isSelected
    ? `<div class="nearest-ping" style="position:absolute;top:0;left:0;width:${size}px;height:${size}px;border-radius:50%;background:${color};"></div>` +
      `<div class="nearest-ping-2" style="position:absolute;top:0;left:0;width:${size}px;height:${size}px;border-radius:50%;background:${color};"></div>`
    : ''

  const html = isNearest && !isSelected
    ? `<div style="position:relative;">${pings}${svg}</div>`
    : svg

  return L.divIcon({
    html,
    className: '',
    iconSize: [size, height],
    iconAnchor: [size / 2, height],
    popupAnchor: [0, -height],
    tooltipAnchor: [size / 2, -height / 2],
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

export default function MapPanel({ restaurants, selected, selectedIndex, onMarkerClick, onPopupClose, hoveredRestaurant, nearestSet }) {
  const { dark } = useDarkMode()
  const flyTarget = selected
    ? [parseFloat(selected.lat), parseFloat(selected.lng)]
    : null

  const tileUrl = dark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'

  return (
    <div className="flex-1 relative">
      <MapContainer
        center={[60.1699, 24.9384]}
        zoom={12}
        className="w-full h-full"
        zoomControl={false}
      >
        <TileLayer
          key={tileUrl}
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url={tileUrl}
        />

        {selected && <FlyTo position={flyTarget} />}

        {restaurants.map((r, i) => {
          const lat = parseFloat(r.lat)
          const lng = parseFloat(r.lng)
          if (isNaN(lat) || isNaN(lng)) return null
          const color = CUISINE_COLORS[r.cuisine] ?? CUISINE_COLORS.default
          const isSelected = selected?.name === r.name && selected?.city === r.city
          const isHovered = hoveredRestaurant?.name === r.name && hoveredRestaurant?.city === r.city
          const isNearest = nearestSet?.has(`${r.name}|${r.city}`) ?? false
          return (
            <Marker
              key={`${r.name}-${i}`}
              position={[lat, lng]}
              icon={makeIcon(color, isSelected, isHovered, isNearest)}
              eventHandlers={{ click: () => onMarkerClick(r) }}
              zIndexOffset={isSelected ? 1000 : isHovered ? 500 : 0}
            >
              <Tooltip direction="top" offset={[0, -36]} opacity={1}>
                <div className="text-xs">
                  <p className="font-semibold text-gray-800 leading-tight">{r.name}</p>
                  <p className="text-gray-500">{r.cuisine ? `${r.cuisine} · ` : ''}{r.city}</p>
                </div>
              </Tooltip>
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
