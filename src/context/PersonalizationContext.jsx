import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useEventStore } from './EventStoreContext.jsx'

const PersonalizationContext = createContext(null)
const INTERESTS_KEY = 'eventease-interest-preferences'
const RECENT_KEY = 'eventease-recently-viewed'

// Art maps to the existing Arts & Culture records. Sports and Business remain
// selectable preferences even when the current local catalogue has no matches.
export const INTEREST_OPTIONS = [
  { label: 'Music', categories: ['Music'] },
  { label: 'Technology', categories: ['Technology'] },
  { label: 'Sports', categories: ['Sports'] },
  { label: 'Art', categories: ['Arts & Culture'] },
  { label: 'Business', categories: ['Business'] },
  { label: 'Food & Drink', categories: ['Food & Drink'] },
  { label: 'Wellness', categories: ['Wellness'] },
  { label: 'Outdoors', categories: ['Outdoors'] },
]

function readArray(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Personalization remains available for this session if storage is blocked.
  }
}

export function PersonalizationProvider({ children }) {
  const { events } = useEventStore()
  const validIds = useMemo(() => new Set(events.map((event) => event.id)), [events])
  const [interests, setInterests] = useState(() => [...new Set(readArray(INTERESTS_KEY).map((label) => label === 'Arts & Culture' ? 'Art' : label))]
    .filter((label) => INTEREST_OPTIONS.some((option) => option.label === label)))
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() => readArray(RECENT_KEY)
    .filter((id, index, list) => typeof id === 'string' && list.indexOf(id) === index).slice(0, 5))
  const sanitizedRecentIds = useMemo(() => recentlyViewedIds.filter((id) => validIds.has(id)).slice(0, 5), [recentlyViewedIds, validIds])

  useEffect(() => save(RECENT_KEY, sanitizedRecentIds), [sanitizedRecentIds])
  useEffect(() => save(INTERESTS_KEY, interests), [interests])

  const updateInterests = useCallback((next) => {
    const safe = [...new Set(next)].filter((label) => INTEREST_OPTIONS.some((option) => option.label === label))
    setInterests(safe)
    save(INTERESTS_KEY, safe)
  }, [])
  const toggleInterest = useCallback((label) => {
    updateInterests(interests.includes(label) ? interests.filter((item) => item !== label) : [...interests, label])
  }, [interests, updateInterests])
  const recordRecentlyViewed = useCallback((id) => {
    if (!validIds.has(id)) return
    setRecentlyViewedIds((current) => {
      const next = [id, ...current.filter((item) => item !== id && validIds.has(item))].slice(0, 5)
      save(RECENT_KEY, next)
      return next
    })
  }, [validIds])
  const recentlyViewedEvents = useMemo(() => sanitizedRecentIds
    .map((id) => events.find((event) => event.id === id)).filter(Boolean), [events, sanitizedRecentIds])
  const value = useMemo(() => ({ interests, updateInterests, toggleInterest, recentlyViewedIds: sanitizedRecentIds, recentlyViewedEvents, recordRecentlyViewed }),
    [interests, updateInterests, toggleInterest, sanitizedRecentIds, recentlyViewedEvents, recordRecentlyViewed])

  return <PersonalizationContext.Provider value={value}>{children}</PersonalizationContext.Provider>
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext)
  if (!context) throw new Error('usePersonalization must be used within a PersonalizationProvider')
  return context
}
