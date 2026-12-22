const Category = ({
  categories,
  selectedCategory,
  onSelect,
  loading,
  error,
  className = '',
}) => (
  <aside className={`h-fit rounded-2xl border border-[#e8ebe4] bg-white p-4 ${className}`}>
    <h2 className="mb-3 text-base font-bold text-[#173c31]">Categories</h2>
    {loading ? (
      <p className="text-sm text-[#718078]" role="status">Loading categories...</p>
    ) : error ? (
      <p className="text-sm text-[#a44435]" role="alert">{error}</p>
    ) : (
      <nav aria-label="Product categories">
        <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
          <li className="shrink-0">
            <button
              type="button"
              onClick={() => onSelect('')}
              aria-pressed={!selectedCategory}
              className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                !selectedCategory
                  ? 'bg-[#173c31] text-white'
                  : 'text-[#52645a] hover:bg-[#f1f4eb] hover:text-[#173c31]'
              }`}
            >
              All products
            </button>
          </li>
          {categories.map((category) => (
            <li key={category._id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(category._id)}
                aria-pressed={selectedCategory === category._id}
                className={`w-full rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  selectedCategory === category._id
                    ? 'bg-[#173c31] text-white'
                    : 'text-[#52645a] hover:bg-[#f1f4eb] hover:text-[#173c31]'
                }`}
              >
                {category.name}
              </button>
            </li>
          ))}
          {categories.length === 0 && (
            <li className="px-3 py-2 text-sm text-[#718078]">No categories yet.</li>
          )}
        </ul>
      </nav>
    )}
  </aside>
)

export default Category
