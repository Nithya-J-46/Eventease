import CategoryFilter from './CategoryFilter.jsx'

const cities = ['Chennai', 'Coimbatore', 'Bengaluru', 'Hyderabad']

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  city,
  onCityChange,
  category,
  categories,
  onCategoryChange,
  priceType,
  onPriceTypeChange,
  sortOrder,
  onSortOrderChange,
}) {
  return (
    <form className="event-controls" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="filter-control filter-control--search">
        <label htmlFor="event-search">Search events</label>
        <div className="search-input-wrap">
          <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/></svg>
          <input
            id="event-search"
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by event title"
            autoComplete="off"
          />
        </div>
      </div>

      <div className="filter-control">
        <label htmlFor="city-filter">City</label>
        <select id="city-filter" value={city} onChange={(event) => onCityChange(event.target.value)}>
          <option value="all">All Cities</option>
          {cities.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>

      <CategoryFilter categories={categories} value={category} onChange={onCategoryChange}/>

      <div className="filter-control">
        <label htmlFor="price-filter">Price</label>
        <select id="price-filter" value={priceType} onChange={(event) => onPriceTypeChange(event.target.value)}>
          <option value="all">All Events</option>
          <option value="free">Free Events</option>
          <option value="paid">Paid Events</option>
        </select>
      </div>

      <div className="filter-control">
        <label htmlFor="sort-filter">Sort by</label>
        <select id="sort-filter" value={sortOrder} onChange={(event) => onSortOrderChange(event.target.value)}>
          <option value="default">Default Order</option>
          <option value="date-asc">Date: Earliest First</option>
          <option value="date-desc">Date: Latest First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </form>
  )
}