import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
  onResetFilter: () => void;
}

export function ProductList({
  products,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onResetFilter,
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-emoji">◇</p>
        <h3>Produk tidak ditemukan</h3>
        <p>Coba ubah kata kunci pencarian atau reset filter kategori.</p>
        <button className="btn-reset" onClick={onResetFilter}>
          Reset Filter
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
          onSelectProduct={onSelectProduct}
        />
      ))}
    </div>
  );
}