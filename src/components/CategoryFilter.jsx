export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div className="filter-control">
      <label htmlFor="category-filter">Category</label>
      <select id="category-filter" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="all">All Categories</option>
        {categories.map((category) => <option key={category} value={category}>{category}</option>)}
      </select>
    </div>
  )
}