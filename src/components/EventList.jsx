import { useMemo, useState } from 'react'
import EventCard from './EventCard.jsx'
import SearchFilter from './SearchFilter.jsx'
import { useEventStore } from '../context/EventStoreContext.jsx'

function filterAndSortEvents(source, { searchTerm, city, category, priceType, sortOrder }) {
  const query = searchTerm.trim().toLocaleLowerCase()
  const filtered = source.filter((event) => {
    const matchesTitle = event.title.toLocaleLowerCase().includes(query)
    const matchesCity = city === 'all' || event.city === city
    const matchesCategory = category === 'all' || event.category === category
    const matchesPrice = priceType === 'all' || (priceType === 'free' ? event.price === 0 : event.price > 0)
    return matchesTitle && matchesCity && matchesCategory && matchesPrice
  })

  const sorted = [...filtered]
  if (sortOrder === 'date-asc') sorted.sort((a, b) => a.date.localeCompare(b.date))
  if (sortOrder === 'date-desc') sorted.sort((a, b) => b.date.localeCompare(a.date))
  if (sortOrder === 'price-asc') sorted.sort((a, b) => a.price - b.price)
  if (sortOrder === 'price-desc') sorted.sort((a, b) => b.price - a.price)
  return sorted
}

export default function EventList() {
  const { events } = useEventStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [city, setCity] = useState('all')
  const [category, setCategory] = useState('all')
  const [priceType, setPriceType] = useState('all')
  const [sortOrder, setSortOrder] = useState('default')
  const categories = useMemo(() => [...new Set(events.map((event) => event.category))].sort((a, b) => a.localeCompare(b)), [events])
  const visibleEvents = useMemo(() => filterAndSortEvents(events, { searchTerm, city, category, priceType, sortOrder }), [events, searchTerm, city, category, priceType, sortOrder])
  const hasActiveFilters = Boolean(searchTerm.trim()) || city !== 'all' || category !== 'all' || priceType !== 'all' || sortOrder !== 'default'
  const resultLabel = `${visibleEvents.length} ${visibleEvents.length === 1 ? 'event' : 'events'} found`

  function clearAllFilters() {
    setSearchTerm('')
    setCity('all')
    setCategory('all')
    setPriceType('all')
    setSortOrder('default')
  }

  return (
    <section className="events-section" id="events" aria-labelledby="events-heading">
      <div className="page-container">
        <div className="section-heading">
          <div><p className="eyebrow eyebrow--dark">Find your next favorite</p><h2 id="events-heading">Events worth stepping out for<span>.</span></h2><p className="section-heading__description">A few good plans, picked for curious people like you.</p></div>
          <div className="result-summary" aria-live="polite" aria-atomic="true">
            <span className="event-count"><span aria-hidden="true">✳</span> {resultLabel}</span>
            {hasActiveFilters && visibleEvents.length > 0 && <button className="clear-filters clear-filters--compact" type="button" onClick={clearAllFilters}>Clear All Filters</button>}
          </div>
        </div>
        <SearchFilter searchTerm={searchTerm} onSearchChange={setSearchTerm} city={city} onCityChange={setCity} category={category} categories={categories} onCategoryChange={setCategory} priceType={priceType} onPriceTypeChange={setPriceType} sortOrder={sortOrder} onSortOrderChange={setSortOrder}/>
        {visibleEvents.length > 0 ? (
          <div className="event-grid">{visibleEvents.map((event) => <EventCard key={event.id} event={event}/>)}</div>
        ) : (
          <div className="empty-state" role="status"><span className="empty-state__icon" aria-hidden="true">⌕</span><h3>No events found</h3><p>Try changing your search or filters to discover more events.</p><button className="button button--primary clear-filters__button" type="button" onClick={clearAllFilters}>Clear All Filters</button></div>
        )}
      </div>
    </section>
  )
}