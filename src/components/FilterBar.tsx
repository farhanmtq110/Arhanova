interface FilterBarProps {
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
}

const CATEGORIES = ['Semua', 'Parfum', 'Baju', 'Celana', 'Sepatu'];

export function FilterBar({
  searchQuery,
  selectedCategory,
  sortBy,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <section className="filter-bar">
      <div className="search-box">
        <input
          type="text"
          placeholder="Cari parfum, baju, celana, atau sepatu di Arhanova..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            className="clear-search"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
          >
            ✕
          </button>
        )}
      </div>

      <div className="category-pills">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            className={`pill ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="sort-box">
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="default">Urutkan: Pilihan</option>
          <option value="price-asc">Harga: Terendah - Tertinggi</option>
          <option value="price-desc">Harga: Tertinggi - Terendah</option>
          <option value="name-asc">Nama: A - Z</option>
        </select>
      </div>
    </section>
  );
}