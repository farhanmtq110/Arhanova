import type { Product } from '../types/product';
import { formatRupiah } from '../data/products';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const hasDiscount = Boolean(product.originalPrice);

  return (
    <article className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div
        className="product-thumb"
        style={{ background: product.surfaceTint }}
        onClick={() => onSelectProduct(product)}
      >
        <div className="badge-group">
          {isOutOfStock && <Badge text="Stok Habis" variant="out-of-stock" />}
          {!isOutOfStock && product.isNew && <Badge text="Baru" variant="new" />}
          {!isOutOfStock && hasDiscount && <Badge text="Diskon" variant="discount" />}
        </div>

        <button
          className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          title="Tandai Favorit"
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        <span className="product-emoji">{product.emoji}</span>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <Badge text={product.category} variant="category" />
          <span className="stock-info">Stok: {product.stock}</span>
        </div>

        <h3 className="product-title" onClick={() => onSelectProduct(product)}>
          {product.name}
        </h3>

        <div className="swatch-row">
          {product.colors.map((hex) => (
            <span
              key={hex}
              className="color-dot"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>

        <div className="price-group">
          <span className="current-price">{formatRupiah(product.price)}</span>
          {product.originalPrice && (
            <span className="original-price">
              {formatRupiah(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="card-actions">
          <button
            className="btn-detail"
            onClick={() => onSelectProduct(product)}
          >
            Lihat Detail
          </button>
          <button
            className="btn-cart"
            disabled={isOutOfStock}
            onClick={() =>
              onAddToCart(product, product.colors[0], product.sizes[0])
            }
          >
            {isOutOfStock ? 'Habis' : '+ Keranjang'}
          </button>
        </div>
      </div>
    </article>
  );
}