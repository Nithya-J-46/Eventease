import { useState } from 'react'
import { useEventStore } from '../context/EventStoreContext.jsx'

export default function QuickEventSearch({ onSearch }) {
  const { events } = useEventStore()
  const cities = [...new Set(events.map((event) => event.city))].sort((a, b) => a.localeCompare(b))
  const categories = [...new Set(events.map((event) => event.category))].sort((a, b) => a.localeCompare(b))
  const [query, setQuery] = useState('')
  const [city, setCity] = useState('all')
  const [category, setCategory] = useState('all')

  function submitSearch(event) {
    event.preventDefault()
    onSearch({ searchTerm: query, city, category })
    document.getElementById('events')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <section className="quick-search" aria-label="Find an event">
      <div className="page-container">
        <form className="quick-search__panel" role="search" onSubmit={submitSearch}>
          <label className="quick-search__field quick-search__field--query">
            <span>Search events</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Artist, experience or place" />
          </label>
          <label className="quick-search__field">
            <span>Select city</span>
            <select value={city} onChange={(event) => setCity(event.target.value)}>
              <option value="all">Everywhere</option>
              {cities.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
          <label className="quick-search__field">
            <span>Choose category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
          <button className="button button--primary quick-search__submit" type="submit"><span aria-hidden="true">⌕</span> Search</button>
        </form>
      </div>
    </section>
  )
}
