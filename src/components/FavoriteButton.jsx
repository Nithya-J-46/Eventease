import { useState } from 'react'
import { useEventStore } from '../context/EventStoreContext.jsx'

export default function FavoriteButton({ eventId, className = '', showLabel = false }) {
  const { isFavorite, toggleFavorite } = useEventStore()
  const [announcement, setAnnouncement] = useState('')
  const saved = isFavorite(eventId)
  const label = saved ? 'Remove from Wishlist' : 'Add to Wishlist'

  function handleToggle() {
    const nextSaved = !saved
    toggleFavorite(eventId)
    setAnnouncement(nextSaved ? 'Added to your wishlist.' : 'Removed from your wishlist.')
  }

  return (
    <>
      <button
        className={`favorite-button${className ? ` ${className}` : ''}${saved ? ' favorite-button--saved' : ''}`}
        type="button"
        aria-label={label}
        aria-pressed={saved}
        onClick={handleToggle}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 5.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.3 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
        {showLabel && <span>{label}</span>}
      </button>
      <span className="visually-hidden" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
    </>
  )
}