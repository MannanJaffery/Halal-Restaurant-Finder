import { createContext, useContext, useState, useLayoutEffect } from 'react'
import PropTypes from 'prop-types'

const DarkModeContext = createContext(null)

function applyDark(isDark) {
  if (isDark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  localStorage.setItem('vhf-dark', String(isDark))
}

export function DarkModeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('vhf-dark') === 'true'
    // Apply immediately (synchronous, before any paint)
    applyDark(stored)
    return stored
  })

  // Keep DOM in sync if state ever changes from outside
  useLayoutEffect(() => {
    applyDark(dark)
  }, [dark])

  function toggleDark() {
    setDark(prev => {
      const next = !prev
      // Also update DOM directly here so it's instant, not deferred
      applyDark(next)
      return next
    })
  }

  return (
    <DarkModeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </DarkModeContext.Provider>
  )
}

DarkModeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export function useDarkMode() {
  return useContext(DarkModeContext)
}
