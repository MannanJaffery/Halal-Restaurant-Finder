import { useState, useEffect } from 'react'
import { sheetParser } from '../utils/sheetParser'

const CSV_URL = 'https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/export?format=csv'

const MOCK_RESTAURANTS = [
  {
    name: "Sultan's Feast Helsinki",
    address: "Urho Kekkosen katu 1, 00100",
    city: "Helsinki",
    latitude: "60.1699",
    longitude: "24.9384",
    cuisine: "Turkish",
    halal_status: "Fully Halal",
    phone: "+358 40 123 4567",
    website: "https://sultansfeast.fi",
    hours: "Mon-Thu 11:00-22:00, Fri 11:00-23:00, Sat-Sun 12:00-22:00",
  },
  {
    name: "Petra Oasis",
    address: "Aleksanterinkatu 15, 00100",
    city: "Helsinki",
    latitude: "60.1679",
    longitude: "24.9430",
    cuisine: "Arab",
    halal_status: "Fully Halal",
    phone: "+358 40 234 5678",
    website: "https://petraoasis.fi",
    hours: "Mon-Sun 12:00-23:00",
  },
  {
    name: "Karachi Spice",
    address: "Hämeentie 22, 00530",
    city: "Helsinki",
    latitude: "60.1850",
    longitude: "24.9500",
    cuisine: "Pakistani",
    halal_status: "Fully Halal",
    phone: "+358 40 345 6789",
    website: "",
    hours: "Mon-Sat 11:00-22:00, Sun 13:00-21:00",
  },
  {
    name: "Habibi Helsinki",
    address: "Iso Roobertinkatu 8, 00120",
    city: "Helsinki",
    latitude: "60.1620",
    longitude: "24.9410",
    cuisine: "Lebanese",
    halal_status: "Fully Halal",
    phone: "+358 40 456 7890",
    website: "https://habibihelsinki.fi",
    hours: "Tue-Thu 11:00-21:00, Fri 11:00-23:00, Sat-Sun 12:00-22:00",
  },
  {
    name: "Bosphorus Grill",
    address: "Tammelankatu 5, 33100",
    city: "Tampere",
    latitude: "61.4971",
    longitude: "23.7608",
    cuisine: "Turkish",
    halal_status: "Halal Options",
    phone: "+358 40 567 8901",
    website: "https://bosphorusgrill.fi",
    hours: "Mon-Fri 10:30-21:00, Sat 11:00-22:00, Sun 12:00-20:00",
  },
  {
    name: "Kebab Palace Tampere",
    address: "Hämeenkatu 14, 33100",
    city: "Tampere",
    latitude: "61.4978",
    longitude: "23.7620",
    cuisine: "Turkish",
    halal_status: "Fully Halal",
    phone: "+358 40 678 9012",
    website: "",
    hours: "Mon-Sun 11:00-23:00",
  },
  {
    name: "Al-Madina",
    address: "Yliopistonkatu 10, 20100",
    city: "Turku",
    latitude: "60.4518",
    longitude: "22.2666",
    cuisine: "Arab",
    halal_status: "Fully Halal",
    phone: "+358 40 789 0123",
    website: "https://almadina.fi",
    hours: "Mon-Sat 11:00-22:00",
  },
  {
    name: "Punjabi Dhaba",
    address: "Kauppakatu 9, 40100",
    city: "Jyväskylä",
    latitude: "62.2415",
    longitude: "25.7209",
    cuisine: "Indian",
    halal_status: "Halal Options",
    phone: "+358 40 890 1234",
    website: "https://punjabijyvaskyla.fi",
    hours: "Tue-Sun 12:00-22:00",
  },
  {
    name: "Sahara Kebab",
    address: "Torikatu 12, 90100",
    city: "Oulu",
    latitude: "65.0121",
    longitude: "25.4651",
    cuisine: "Arab",
    halal_status: "Fully Halal",
    phone: "+358 40 901 2345",
    website: "",
    hours: "Mon-Sun 10:00-23:00",
  },
  {
    name: "Istanbul Sofrasi",
    address: "Espoonkatu 6, 02770",
    city: "Espoo",
    latitude: "60.2052",
    longitude: "24.6559",
    cuisine: "Turkish",
    halal_status: "Fully Halal",
    phone: "+358 40 012 3456",
    website: "https://istanbulsofrasi.fi",
    hours: "Mon-Sat 11:00-22:00, Sun 12:00-21:00",
  },
]

export function useRestaurants() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (CSV_URL.includes('YOUR_SHEET_ID')) {
      setRestaurants(MOCK_RESTAURANTS)
      setLoading(false)
      return
    }

    fetch(CSV_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch restaurant data')
        return res.text()
      })
      .then(csv => {
        const parsed = sheetParser(csv)
        setRestaurants(parsed.length ? parsed : MOCK_RESTAURANTS)
        setLoading(false)
      })
      .catch(() => {
        setRestaurants(MOCK_RESTAURANTS)
        setLoading(false)
        setError('Could not load live data — showing sample restaurants.')
      })
  }, [])

  return { restaurants, loading, error }
}
