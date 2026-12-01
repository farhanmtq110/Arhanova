interface FilterBarProps {
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  onSortChange: (sort: string) => void;
}

export function FilterBar({
  searchQuery,
  sortBy,
  onSearchChange,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari parfum, baju, celana, atau sepatu di Arhanova..."
          aria-label="Cari produk di Arhanova"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
          >
            ✕
          </button>
        )}
      </div>

      <div className="sort-box">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Urutkan produk"
        >
          <option value="default">Urutkan: Pilihan</option>
          <option value="price-asc">Harga: Terendah ke Tertinggi</option>
          <option value="price-desc">Harga: Tertinggi ke Terendah</option>
          <option value="name-asc">Nama: A - Z</option>
        </select>
      </div>
    </div>
  );
}