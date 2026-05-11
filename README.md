# Verdant Halal Finder

A modern, mobile-first web app for discovering halal restaurants across Finland. Built as part of the Neuralflex Frontend Trainee Task.

---

## Features

- **Restaurant discovery** — browse all halal restaurants in Finland with images, ratings, cuisine type, and halal certification status
- **Search & filter** — search by name or city; filter by cuisine type
- **Interactive map** — CartoDB map with colour-coded pins per cuisine; click a pin to preview the restaurant
- **Near Me** — geolocates the user and highlights the 3 nearest restaurants with pulsing map pins
- **Favorites** — heart any restaurant; persisted in `localStorage`
- **Recent history** — automatically tracks the last 10 restaurants you viewed; accessible from the sidebar
- **Detail page** — full-screen view with an image carousel, opening hours, address, Google Maps link, and share button
- **Dark mode** — system-aware toggle with a green-tinted dark palette; persisted in `localStorage`
- **Responsive** — list/map tab switcher on mobile; resizable split-panel on desktop

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 18 + Vite |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| Map | React Leaflet + Leaflet |
| Animation | Framer Motion |
| Icons | Lucide React |
| Font | Noto Sans (Google Fonts) |
| Data | Google Sheets → CSV via Railway |

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env.local` file in the project root:

```env
VITE_CSV_URL=https://your-railway-or-sheets-csv-url-here
```

The CSV must have at minimum these columns:
`name`, `city`, `address`, `lat`, `lng`, `cuisine`, `halal_status`, `hours`, `phone`, `website`

### 3. Run the dev server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## Project Structure

```
src/
├── components/
│   ├── discover/
│   │   ├── FilterBar.jsx       — cuisine filter chips
│   │   ├── MapPanel.jsx        — Leaflet map with custom SVG pins
│   │   ├── RestaurantCard.jsx  — card with image, rating, halal badge
│   │   ├── RestaurantList.jsx  — scrollable list with search
│   │   ├── SelectedPopup.jsx   — floating popup on pin click
│   │   └── Sidebar.jsx         — icon nav (Discover / Favorites / Recent)
│   ├── restaurant/
│   │   ├── HoursCard.jsx       — opening hours with today highlight
│   │   ├── LocationCard.jsx    — address + maps link
│   │   └── RestaurantHero.jsx  — image carousel + halal badge
│   └── Navbar.jsx
├── contexts/
│   ├── DarkModeContext.jsx     — dark class toggle + localStorage
│   └── RestaurantsContext.jsx  — single CSV fetch, shared app-wide
├── hooks/
│   ├── useFavorites.js         — localStorage heart set
│   ├── useRecent.js            — localStorage recent-10 list
│   └── useRestaurants.js       — re-export from context
├── pages/
│   ├── DiscoverPage.jsx        — main split-panel view
│   ├── RestaurantDetailPage.jsx
│   └── SettingsPage.jsx
└── utils/
    └── halalBadge.js           — badge label/colour helper
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_CSV_URL` | Yes | Public URL returning the restaurants CSV |

---

## Author

**Mannan Jaffery** — Neuralflex Frontend Trainee Task
