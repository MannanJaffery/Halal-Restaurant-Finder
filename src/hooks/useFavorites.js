import { useState, useCallback } from 'react'

const KEY = 'vhf-favorites'

function load() {
  try { return new Set(JSON.parse(localStorage.getItem(KEY) ?? '[]')) }
  catch { return new Set() }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(load)

  const toggleFavorite = useCallback((name) => {
    setFavorites(prev => {
      const next = new Set(prev)
      next.has(name) ? next.delete(name) : next.add(name)
      localStorage.setItem(KEY, JSON.stringify([...next]))
      return next
    })
  }, [])

  const isFavorited = useCallback((name) => favorites.has(name), [favorites])

  return { favorites, toggleFavorite, isFavorited }
}
