import { useRef, useState } from 'react';
import { PRODUCTS_DATA, STUDENT_INFO } from './data/products';
import { Product, CartItemType } from './types/product';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { ProductList } from './components/ProductList';
import { DetailModal } from './components/DetailModal';
import { Cart } from './components/Cart';
import './App.css';

const LIFESTYLE_PILLARS = [
  {
    category: 'Parfum',
    title: 'SCENT & AURA',
    desc: 'Aroma berkarakter untuk menemani hari.',
    emoji: '🧴',
  },
  {
    category: 'Baju',
    title: 'DAILY TOPS',
    desc: 'Kaos boxy dan overshirt berbahan nyaman.',
    emoji: '👕',
  },
  {
    category: 'Celana',
    title: 'TAILORED & DENIM',
    desc: 'Potongan rapi untuk gerak lebih bebas.',
    emoji: '👖',
  },
  {
    category: 'Sepatu',
    title: 'URBAN FOOTWEAR',
    desc: 'Sneakers & loafers untuk langkah harian.',
    emoji: '👟',
  },
];

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState<number[]>([1, 3]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [cart, setCart] = useState<CartItemType[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const catalogSectionRef = useRef<HTMLElement | null>(null);

  const scrollToCatalog = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleFavorite = (productId: number) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    selectedColor: string,
    selectedSize: string
  ) => {
    if (product.stock === 0) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );

      if (existing) {
        if (existing.quantity >= product.stock) return prev;
        return prev.map((item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        { product, selectedColor, selectedSize, quantity: 1 },
      ];
    });
  };

  const handleUpdateQuantity = (lineKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          const currentKey = `${item.product.id}-${item.selectedColor}-${item.selectedSize}`;
          return currentKey === lineKey
            ? { ...item, quantity: item.quantity + delta }
            : item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (lineKey: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          `${item.product.id}-${item.selectedColor}-${item.selectedSize}` !==
          lineKey
      )
    );
  };

  const handleResetFilter = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSortBy('default');
    setShowOnlyFavorites(false);
  };

  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'Semua' || product.category === selectedCategory;
    const matchesFavorite =
      !showOnlyFavorites || favorites.includes(product.id);

    return matchesSearch && matchesCategory && matchesFavorite;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
    return 0;
  });

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <Navbar
        cartCount={totalCartItems}
        favoriteCount={favorites.length}
        showOnlyFavorites={showOnlyFavorites}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onToggleFavorites={() => setShowOnlyFavorites((prev) => !prev)}
        onOpenCart={() => setIsCartOpen(true)}
        onGoHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />

      <main className="page-container">
        {/* Hero Banner gaya Aero Step */}
        <section className="hero-banner">
          <div className="hero-copy">
            <span className="hero-kicker">ARHANOVA • LIFESTYLE COLLECTION</span>
            <h1>
              GAYA &amp; AROMA UNTUK RITME HARIAN ANDA
            </h1>
            <p>
              Kurasi parfum berkarakter, baju, celana, dan sepatu pilihan dengan
              nuansa tenang dan modern.
            </p>
            <div className="hero-cta-group">
              <button className="btn-olive" onClick={scrollToCatalog}>
                Lihat Koleksi
              </button>
              <button
                className="btn-starset"
                onClick={() => {
                  setSelectedCategory('Parfum');
                  scrollToCatalog();
                }}
              >
                Eksplor Parfum
              </button>
            </div>
          </div>

          <div className="hero-visual-panel">
            <div className="hero-showcase-card">
              <span className="hero-showcase-emoji">👟</span>
              <div>
                <strong>Arhanova Daily Edit</strong>
                <p>Parfum • Baju • Celana • Sepatu</p>
              </div>
            </div>

            <div className="hero-mini-cards">
              <div className="mini-perk">
                <strong>4 Kategori</strong>
                <span>Parfum, Baju, Celana, Sepatu</span>
              </div>
              <div className="mini-perk">
                <strong>Kurasi Rapi</strong>
                <span>Detail ukuran &amp; aroma</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pilar Kategori bergaya kartu blok Aero Step */}
        <section className="pillar-grid">
          {LIFESTYLE_PILLARS.map((pillar) => (
            <button
              key={pillar.category}
              type="button"
              className="pillar-card"
              onClick={() => {
                setSelectedCategory(pillar.category);
                setShowOnlyFavorites(false);
                scrollToCatalog();
              }}
            >
              <span className="pillar-emoji">{pillar.emoji}</span>
              <div>
                <h4>{pillar.title}</h4>
                <p>{pillar.desc}</p>
              </div>
            </button>
          ))}
        </section>

        {/* Katalog Utama */}
        <section ref={catalogSectionRef} className="catalog-section">
          <div className="catalog-header">
            <div>
              <span className="eyebrow">KOLEKSI TERPILIH</span>
              <h2>Katalog Arhanova</h2>
            </div>
            <span className="result-count">
              Menampilkan <strong>{filteredProducts.length}</strong> produk
              {showOnlyFavorites ? ' (Favorit)' : ''}
            </span>
          </div>

          <FilterBar
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            sortBy={sortBy}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onSortChange={setSortBy}
          />

          <ProductList
            products={filteredProducts}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onSelectProduct={setSelectedProduct}
            onResetFilter={handleResetFilter}
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>Arhanova</strong>
            <p>
              {STUDENT_INFO.name} • NIM {STUDENT_INFO.nim} ({STUDENT_INFO.className})
            </p>
          </div>
          <a
            href={STUDENT_INFO.portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="portfolio-link"
          >
            Website Pribadi: {STUDENT_INFO.portfolioUrl} ↗
          </a>
        </div>
      </footer>

      <DetailModal
        product={selectedProduct}
        allProducts={PRODUCTS_DATA}
        favorites={favorites}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(prod) => setSelectedProduct(prod)}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={handleAddToCart}
      />

      <Cart
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;