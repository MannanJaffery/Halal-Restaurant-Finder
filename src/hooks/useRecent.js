import { useState, useCallback } from 'react'

const KEY = 'vhf-recent'
const MAX = 10

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '[]') }
  catch { return [] }
}

export function useRecent() {
  const [recent, setRecent] = useState(load)

  const addRecent = useCallback((restaurant) => {
    setRecent(prev => {
      const filtered = prev.filter(r => r.name !== restaurant.name || r.city !== restaurant.city)
      const next = [restaurant, ...filtered].slice(0, MAX)
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }, [])

  return { recent, addRecent }
}
