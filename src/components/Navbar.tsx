interface NavbarProps {
  cartCount: number;
  favoriteCount: number;
  showOnlyFavorites: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onToggleFavorites: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
  onBackToCover?: () => void;
}

const NAV_ITEMS = ['Semua', 'Parfum', 'Baju', 'Celana', 'Sepatu'];

export function Navbar({
  cartCount,
  favoriteCount,
  showOnlyFavorites,
  selectedCategory,
  onSelectCategory,
  onToggleFavorites,
  onOpenCart,
  onGoHome,
  onBackToCover,
}: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="navbar-brand-group">
          <button type="button" className="brand-logo" onClick={onGoHome}>
            Arhanova
          </button>

          {onBackToCover && (
            <button
              type="button"
              className="back-cover-icon-btn"
              onClick={onBackToCover}
              title="Kembali ke Halaman Pembuka"
              aria-label="Kembali ke Halaman Pembuka"
            >
              ←
            </button>
          )}
        </div>

        <nav className="nav-links" aria-label="Kategori Utama">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              className={`nav-link ${selectedCategory === item && !showOnlyFavorites ? 'active' : ''}`}
              onClick={() => {
                onSelectCategory(item);
                onGoHome();
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className={`icon-action ${showOnlyFavorites ? 'active' : ''}`}
          onClick={onToggleFavorites}
          title="Filter Favorit"
        >
          <span>{showOnlyFavorites ? '♥' : '♡'}</span>
          <span className="action-label">Favorit ({favoriteCount})</span>
        </button>

        <button
          type="button"
          className="icon-action cart-action"
          onClick={onOpenCart}
          title="Buka Keranjang"
        >
          <span>🛍</span>
          <span className="action-label">Keranjang</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}