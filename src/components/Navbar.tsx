import { STUDENT_INFO } from '../data/products';

interface NavbarProps {
  cartCount: number;
  favoriteCount: number;
  showOnlyFavorites: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onToggleFavorites: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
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
}: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="brand-logo" onClick={onGoHome}>
          Arhanova
        </button>

        <nav className="nav-links" aria-label="Kategori Utama">
          {NAV_ITEMS.map((item) => (
            <button
              key={item}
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

      <div className="student-pill">
        <span>{STUDENT_INFO.name}</span>
        <span>•</span>
        <span>{STUDENT_INFO.nim}</span>
      </div>

      <div className="navbar-actions">
        <button
          className={`icon-action ${showOnlyFavorites ? 'active' : ''}`}
          onClick={onToggleFavorites}
          title="Filter Favorit"
        >
          <span>{showOnlyFavorites ? '♥' : '♡'}</span>
          <span className="action-label">Favorit ({favoriteCount})</span>
        </button>

        <button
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