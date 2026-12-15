import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'

const ThemeContext = createContext(null)
const THEME_STORAGE_KEY = 'eventease-theme'
const VALID_THEMES = ['dark', 'light']

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return VALID_THEMES.includes(savedTheme) ? savedTheme : null
  } catch {
    return null
  }
}

function getSystemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
}

function getInitialTheme() {
  const bootstrappedTheme = document.documentElement.dataset.theme
  if (VALID_THEMES.includes(bootstrappedTheme)) return bootstrappedTheme
  return readSavedTheme() ?? getSystemTheme()
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)
  const [hasSavedPreference, setHasSavedPreference] = useState(() => readSavedTheme() !== null)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }, [theme])

  useEffect(() => {
    if (!hasSavedPreference) return undefined
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Keep the selected theme for this session when storage is unavailable.
    }
    return undefined
  }, [theme, hasSavedPreference])

  useEffect(() => {
    if (hasSavedPreference || !window.matchMedia) return undefined
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const updateFromSystem = (event) => setTheme(event.matches ? 'dark' : 'light')
    mediaQuery.addEventListener?.('change', updateFromSystem)
    return () => mediaQuery.removeEventListener?.('change', updateFromSystem)
  }, [hasSavedPreference])

  const toggleTheme = useCallback(() => {
    setHasSavedPreference(true)
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
  }, [])
  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
