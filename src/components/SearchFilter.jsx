import { useEffect, useMemo, useRef, useState } from 'react'
import CategoryFilter from './CategoryFilter.jsx'

const cities = ['Chennai', 'Coimbatore', 'Bengaluru', 'Hyderabad']
const RECENT_SEARCHES_KEY = 'eventease-recent-searches'
const MAX_RECENT_SEARCHES = 5

function readRecentSearches() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(RECENT_SEARCHES_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return [...new Set(saved.filter((item) => typeof item === 'string').map((item) => item.trim()).filter(Boolean))]
      .slice(0, MAX_RECENT_SEARCHES)
  } catch {
    return []
  }
}

function matchesSearch(event, query) {
  const searchableText = [event.title, event.description, event.category, event.city, event.venue]
    .join(' ')
    .toLocaleLowerCase()
  return searchableText.includes(query.trim().toLocaleLowerCase())
}

function SearchIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg>
}

export default function SearchFilter({
  events,
  searchTerm,
  onSearchChange,
  city,
  onCityChange,
  category,
  categories,
  onCategoryChange,
  priceType,
  onPriceTypeChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  dateRangeError,
  priceRangeError,
  sortOrder,
  onSortOrderChange,
}) {
  const searchAreaRef = useRef(null)
  const searchInputRef = useRef(null)
  const [recentSearches, setRecentSearches] = useState(readRecentSearches)
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const [activeSuggestion, setActiveSuggestion] = useState(-1)
  const [moreFiltersOpen, setMoreFiltersOpen] = useState(() => typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(min-width: 901px)').matches)
  const query = searchTerm.trim()
  const suggestions = useMemo(() => query
    ? events.filter((event) => matchesSearch(event, query)).slice(0, 6)
    : [], [events, query])
  const showRecentSearches = suggestionsOpen && !query && recentSearches.length > 0
  const showSuggestions = suggestionsOpen && Boolean(query)

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(recentSearches))
    } catch {
      // Search remains available when browser storage is blocked or full.
    }
  }, [recentSearches])

  useEffect(() => {
    function closeOnOutsidePointer(event) {
      if (!searchAreaRef.current?.contains(event.target)) setSuggestionsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer)
  }, [])

  function rememberSearch(value) {
    const term = value.trim()
    if (!term) return
    setRecentSearches((current) => [term, ...current.filter((item) => item.toLocaleLowerCase() !== term.toLocaleLowerCase())]
      .slice(0, MAX_RECENT_SEARCHES))
  }

  function selectSearch(value) {
    onSearchChange(value)
    rememberSearch(value)
    setSuggestionsOpen(false)
    setActiveSuggestion(-1)
    searchInputRef.current?.focus()
  }

  function clearSearch() {
    onSearchChange('')
    setActiveSuggestion(-1)
    setSuggestionsOpen(true)
    searchInputRef.current?.focus()
  }

  function handleSearchKeyDown(event) {
    if (event.key === 'ArrowDown' && suggestions.length > 0) {
      event.preventDefault()
      setSuggestionsOpen(true)
      setActiveSuggestion((current) => (current + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp' && suggestions.length > 0) {
      event.preventDefault()
      setSuggestionsOpen(true)
      setActiveSuggestion((current) => current <= 0 ? suggestions.length - 1 : current - 1)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      if (activeSuggestion >= 0 && suggestions[activeSuggestion]) {
        selectSearch(suggestions[activeSuggestion].title)
      } else {
        rememberSearch(searchTerm)
        setSuggestionsOpen(false)
      }
    } else if (event.key === 'Escape') {
      setSuggestionsOpen(false)
      setActiveSuggestion(-1)
    }
  }

  function removeRecentSearch(event, value) {
    event.stopPropagation()
    setRecentSearches((current) => current.filter((item) => item !== value))
  }

  return (
    <form className="event-controls" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="filter-control filter-control--search" ref={searchAreaRef}>
        <label htmlFor="event-search">Search events</label>
        <div className="search-input-wrap">
          <SearchIcon />
          <input
            ref={searchInputRef}
            id="event-search"
            type="text"
            role="combobox"
            value={searchTerm}
            onChange={(event) => { onSearchChange(event.target.value); setActiveSuggestion(-1); setSuggestionsOpen(true) }}
            onFocus={() => setSuggestionsOpen(true)}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search events, places or experiences"
            autoComplete="off"
            aria-autocomplete="list"
            aria-expanded={showSuggestions || showRecentSearches}
            aria-controls="event-search-suggestions"
            aria-activedescendant={activeSuggestion >= 0 && showSuggestions ? `event-suggestion-${activeSuggestion}` : undefined}
          />
          {searchTerm && <button className="search-clear" type="button" aria-label="Clear search" onClick={clearSearch}>×</button>}
        </div>

        {(showSuggestions || showRecentSearches) && (
          <div className="search-dropdown" id="event-search-suggestions">
            {showSuggestions && (
              <>
                <p className="search-dropdown__heading" id="suggestions-heading">Suggestions</p>
                {suggestions.length > 0 ? (
                  <div className="search-suggestions" role="listbox" aria-labelledby="suggestions-heading">
                    {suggestions.map((event, index) => (
                      <button
                        className={`search-suggestion${activeSuggestion === index ? ' search-suggestion--active' : ''}`}
                        id={`event-suggestion-${index}`}
                        key={event.id}
                        type="button"
                        role="option"
                        aria-selected={activeSuggestion === index}
                        onMouseDown={(eventClick) => eventClick.preventDefault()}
                        onClick={() => selectSearch(event.title)}
                      >
                        <span className="search-suggestion__title">{event.title}</span>
                        <span className="search-suggestion__meta">{event.city}<span aria-hidden="true">·</span>{event.category}</span>
                      </button>
                    ))}
                  </div>
                ) : <p className="search-dropdown__empty">No matching events yet.</p>}
              </>
            )}

            {showRecentSearches && (
              <>
                <p className="search-dropdown__heading">Recent searches</p>
                <ul className="recent-searches">
                  {recentSearches.map((term) => (
                    <li className="recent-searches__item" key={term}>
                      <button className="recent-searches__term" type="button" onClick={() => selectSearch(term)}>
                        <span aria-hidden="true">◷</span>{term}
                      </button>
                      <button className="recent-searches__remove" type="button" aria-label={`Remove recent search ${term}`} onClick={(event) => removeRecentSearch(event, term)}>×</button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}
      </div>

      <div className="filter-control">
        <label htmlFor="city-filter">City</label>
        <select id="city-filter" value={city} onChange={(event) => onCityChange(event.target.value)}>
          <option value="all">All Cities</option>
          {cities.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>

      <CategoryFilter categories={categories} value={category} onChange={onCategoryChange} />

      <details className="secondary-filters" open={moreFiltersOpen} onToggle={(event) => setMoreFiltersOpen(event.currentTarget.open)}>
        <summary className="secondary-filters__summary"><span>{moreFiltersOpen ? 'Fewer filters' : 'More filters'}</span><span className="secondary-filters__hint">Date, price and sort</span><span className="secondary-filters__chevron" aria-hidden="true">&#8964;</span></summary>
        <div className="secondary-filters__grid">
      <div className="filter-control">
        <label htmlFor="price-filter">Entry type</label>
        <select id="price-filter" value={priceType} onChange={(event) => onPriceTypeChange(event.target.value)}>
          <option value="all">All events</option>
          <option value="free">Free events</option>
          <option value="paid">Paid events</option>
        </select>
      </div>

      <div className="filter-control filter-control--date-range">
        <span className="filter-control__legend">Event dates</span>
        <div className="filter-control__pair">
          <label><span>From</span><input aria-label="Start date" type="date" value={startDate} max={endDate || undefined} onChange={(event) => onStartDateChange(event.target.value)} aria-invalid={Boolean(dateRangeError)} aria-describedby={dateRangeError ? 'date-range-error' : undefined} /></label>
          <label><span>To</span><input aria-label="End date" type="date" value={endDate} min={startDate || undefined} onChange={(event) => onEndDateChange(event.target.value)} aria-invalid={Boolean(dateRangeError)} aria-describedby={dateRangeError ? 'date-range-error' : undefined} /></label>
        </div>
        {dateRangeError && <p className="filter-error" id="date-range-error" role="alert">{dateRangeError}</p>}
      </div>

      <div className="filter-control filter-control--price-range">
        <span className="filter-control__legend">Ticket price (₹)</span>
        <div className="filter-control__pair">
          <label><span>Min</span><input aria-label="Minimum ticket price" type="number" min="0" step="1" placeholder="Any" value={minPrice} onChange={(event) => onMinPriceChange(event.target.value)} aria-invalid={Boolean(priceRangeError)} aria-describedby={priceRangeError ? 'price-range-error' : undefined} /></label>
          <label><span>Max</span><input aria-label="Maximum ticket price" type="number" min="0" step="1" placeholder="Any" value={maxPrice} onChange={(event) => onMaxPriceChange(event.target.value)} aria-invalid={Boolean(priceRangeError)} aria-describedby={priceRangeError ? 'price-range-error' : undefined} /></label>
        </div>
        {priceRangeError && <p className="filter-error" id="price-range-error" role="alert">{priceRangeError}</p>}
      </div>

      <div className="filter-control filter-control--sort">
        <label htmlFor="sort-filter">Sort by</label>
        <select id="sort-filter" value={sortOrder} onChange={(event) => onSortOrderChange(event.target.value)}>
          <option value="default">Featured</option>
          <option value="date-asc">Date: Earliest first</option>
          <option value="date-desc">Date: Latest first</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
        </select>
      </div>
        </div>
      </details>
    </form>
  )
}
