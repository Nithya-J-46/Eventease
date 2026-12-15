function formatDate(value) {
  if (!value) return ''
  const [year, month, day] = value.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, month - 1, day)))
}

function formatPrice(value) {
  return Number(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })
}

export default function ActiveFilterChips({
  city,
  onClearCity,
  category,
  onClearCategory,
  priceType,
  minPrice,
  maxPrice,
  onClearPrice,
  startDate,
  endDate,
  onClearDate,
  onClearAll,
  hasActiveFilters,
}) {
  const chips = []
  if (city !== 'all') chips.push({ key: 'city', label: `City · ${city}`, onRemove: onClearCity })
  if (category !== 'all') chips.push({ key: 'category', label: `Category · ${category}`, onRemove: onClearCategory })

  if (priceType !== 'all' || minPrice !== '' || maxPrice !== '') {
    const parts = []
    if (priceType === 'free') parts.push('Free')
    if (priceType === 'paid') parts.push('Paid')
    if (minPrice !== '' && maxPrice !== '') parts.push(`₹${formatPrice(minPrice)}–₹${formatPrice(maxPrice)}`)
    else if (minPrice !== '') parts.push(`From ₹${formatPrice(minPrice)}`)
    else if (maxPrice !== '') parts.push(`Up to ₹${formatPrice(maxPrice)}`)
    chips.push({ key: 'price', label: `Price · ${parts.join(' · ')}`, onRemove: onClearPrice })
  }

  if (startDate || endDate) {
    const rangeLabel = startDate && endDate
      ? `${formatDate(startDate)} – ${formatDate(endDate)}`
      : startDate ? `From ${formatDate(startDate)}` : `Until ${formatDate(endDate)}`
    chips.push({ key: 'date', label: `Date · ${rangeLabel}`, onRemove: onClearDate })
  }

  if (chips.length === 0 && !hasActiveFilters) return null

  return (
    <div className="active-filters" role="group" aria-label="Active filters">
      {chips.length > 0 && <ul className="active-filter-chips">{chips.map((chip) => (
        <li key={chip.key}>
          <button className="active-filter-chip" type="button" onClick={chip.onRemove} aria-label={`Remove ${chip.label} filter`}>
            <span>{chip.label}</span><span className="active-filter-chip__close" aria-hidden="true">×</span>
          </button>
        </li>
      ))}</ul>}
      {hasActiveFilters && <button className="clear-filters active-filters__clear" type="button" onClick={onClearAll}>Clear all</button>}
    </div>
  )
}
