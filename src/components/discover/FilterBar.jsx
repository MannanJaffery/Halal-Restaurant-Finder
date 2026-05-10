import { motion } from 'framer-motion'

export default function FilterBar({ cuisines, activeFilter, onFilterChange }) {
  const chips = ['All', ...cuisines]

  return (
    <div className="flex items-center gap-2 px-4 py-3 overflow-x-auto scrollbar-none border-b border-gray-100">
      {chips.map(chip => (
        <motion.button
          key={chip}
          whileTap={{ scale: 0.95 }}
          onClick={() => onFilterChange(chip === 'All' ? '' : chip)}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
            (chip === 'All' && !activeFilter) || activeFilter === chip
              ? 'bg-primary text-white shadow-sm'
              : 'bg-gray-100 text-text-muted hover:bg-gray-200 hover:text-text-dark'
          }`}
        >
          {chip}
        </motion.button>
      ))}
    </div>
  )
}
