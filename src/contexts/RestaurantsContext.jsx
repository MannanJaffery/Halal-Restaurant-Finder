import { createContext, useContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { sheetParser } from '../utils/sheetParser'

const CSV_URL = import.meta.env.VITE_SHEETS_URL_CSV

const RestaurantsContext = createContext(null)

export function RestaurantsProvider({ children }) {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!CSV_URL) {
      setError('CSV URL not configured')
      setLoading(false)
      return
    }
    fetch(CSV_URL)
      .then(r => { if (!r.ok) throw new Error('Fetch failed'); return r.text() })
      .then(csv => { setRestaurants(sheetParser(csv)); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  return (
    <RestaurantsContext.Provider value={{ restaurants, loading, error }}>
      {children}
    </RestaurantsContext.Provider>
  )
}

RestaurantsProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export function useRestaurants() {
  return useContext(RestaurantsContext)
}
