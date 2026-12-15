import { useMemo, useState } from 'react'
import EventCard from './EventCard.jsx'
import SearchFilter from './SearchFilter.jsx'
import ActiveFilterChips from './ActiveFilterChips.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'

export function filterAndSortEvents(source, filters) {
  const query = filters.searchTerm.trim().toLocaleLowerCase()
  const minPrice = filters.minPrice === '' ? null : Number(filters.minPrice)
  const maxPrice = filters.maxPrice === '' ? null : Number(filters.maxPrice)

  const filtered = source.filter((event) => {
    const searchableText = [event.title, event.description, event.category, event.city, event.venue]
      .join(' ')
      .toLocaleLowerCase()
    const matchesSearch = !query || searchableText.includes(query)
    const matchesCity = filters.city === 'all' || event.city === filters.city
    const matchesCategory = filters.category === 'all' || event.category === filters.category
    const matchesPriceType = filters.priceType === 'all'
      || (filters.priceType === 'free' ? event.price === 0 : event.price > 0)
    const matchesPriceRange = (minPrice === null || event.price >= minPrice)
      && (maxPrice === null || event.price <= maxPrice)
    const matchesStartDate = !filters.startDate || event.date >= filters.startDate
    const matchesEndDate = !filters.endDate || event.date <= filters.endDate
    return matchesSearch && matchesCity && matchesCategory && matchesPriceType
      && matchesPriceRange && matchesStartDate && matchesEndDate
  })

  if (filters.dateRangeError || filters.priceRangeError) return []

  const sorted = [...filtered]
  if (filters.sortOrder === 'date-asc') sorted.sort((a, b) => a.date.localeCompare(b.date))
  if (filters.sortOrder === 'date-desc') sorted.sort((a, b) => b.date.localeCompare(a.date))
  if (filters.sortOrder === 'price-asc') sorted.sort((a, b) => a.price - b.price)
  if (filters.sortOrder === 'price-desc') sorted.sort((a, b) => b.price - a.price)
  return sorted
}

function getPriceRangeError(minPrice, maxPrice) {
  const invalidMin = minPrice !== '' && (!Number.isFinite(Number(minPrice)) || Number(minPrice) < 0)
  const invalidMax = maxPrice !== '' && (!Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0)
  if (invalidMin) return 'Minimum price must be zero or more.'
  if (invalidMax) return 'Maximum price must be zero or more.'
  if (minPrice !== '' && maxPrice !== '' && Number(minPrice) > Number(maxPrice)) {
    return 'Minimum price must not exceed maximum price.'
  }
  return ''
}

export default function EventList({ initialFilters }) {
  const { events } = useEventStore()
  const [searchTerm, setSearchTerm] = useState(() => initialFilters?.searchTerm ?? '')
  const [city, setCity] = useState(() => initialFilters?.city ?? 'all')
  const [category, setCategory] = useState(() => initialFilters?.category ?? 'all')

  const [priceType, setPriceType] = useState('all')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [sortOrder, setSortOrder] = useState('default')
  const categories = useMemo(() => [...new Set(events.map((event) => event.category))].sort((a, b) => a.localeCompare(b)), [events])
  const dateRangeError = startDate && endDate && startDate > endDate
    ? 'End date must be the same as or later than the start date.'
    : ''
  const priceRangeError = getPriceRangeError(minPrice, maxPrice)
  const filters = { searchTerm, city, category, priceType, minPrice, maxPrice, startDate, endDate, sortOrder, dateRangeError, priceRangeError }
  const visibleEvents = filterAndSortEvents(events, filters)
  const hasActiveFilters = Boolean(searchTerm.trim()) || city !== 'all' || category !== 'all'
    || priceType !== 'all' || minPrice !== '' || maxPrice !== '' || startDate !== '' || endDate !== ''
    || sortOrder !== 'default'

  function clearAllFilters() {
    setSearchTerm('')
    setCity('all')
    setCategory('all')
    setPriceType('all')
    setMinPrice('')
    setMaxPrice('')
    setStartDate('')
    setEndDate('')
    setSortOrder('default')
  }

  return (
    <section className="events-section" id="events" aria-labelledby="events-heading">
      <div className="page-container">
        <div className="section-heading">
          <div><p className="eyebrow eyebrow--dark">Find your next favorite</p><h2 id="events-heading">Events worth stepping out for<span>.</span></h2><p className="section-heading__description">A few good plans, picked for curious people like you.</p></div>
        </div>

        <SearchFilter
          events={events}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          city={city}
          onCityChange={setCity}
          category={category}
          categories={categories}
          onCategoryChange={setCategory}
          priceType={priceType}
          onPriceTypeChange={setPriceType}
          minPrice={minPrice}
          onMinPriceChange={setMinPrice}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          startDate={startDate}
          onStartDateChange={setStartDate}
          endDate={endDate}
          onEndDateChange={setEndDate}
          dateRangeError={dateRangeError}
          priceRangeError={priceRangeError}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />

        <ActiveFilterChips
          city={city}
          onClearCity={() => setCity('all')}
          category={category}
          onClearCategory={() => setCategory('all')}
          priceType={priceType}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onClearPrice={() => { setPriceType('all'); setMinPrice(''); setMaxPrice('') }}
          startDate={startDate}
          endDate={endDate}
          onClearDate={() => { setStartDate(''); setEndDate('') }}
          onClearAll={clearAllFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {visibleEvents.length > 0 ? (
          <div className="event-grid">{visibleEvents.map((event) => <EventCard key={event.id} event={event} />)}</div>
        ) : (
          <div className="empty-state" role="status">
            <span className="empty-state__icon" aria-hidden="true">âŒ•</span>
            <h3>No events found</h3>
            <p>{dateRangeError || priceRangeError || 'Try adjusting your search or filters to find an event that fits.'}</p>
            <button className="button button--primary clear-filters__button" type="button" onClick={clearAllFilters}>Clear all filters</button>
          </div>
        )}
      </div>
    </section>
  )
}
