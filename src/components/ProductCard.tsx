import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
  onSelectProduct: (product: Product) => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const defaultVariant = product.variants?.[0];
  const defaultColor = defaultVariant ? defaultVariant.name : product.colors[0];
  const defaultSize = product.sizes[0];
  const displayImage = defaultVariant?.image || product.image;

  return (
    <article className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div
        className="product-thumb"
        style={{ backgroundColor: product.accentBg }}
        onClick={() => onSelectProduct(product)}
      >
        {displayImage ? (
          <img
            src={displayImage}
            alt={product.name}
            className="product-card-img"
            loading="lazy"
          />
        ) : (
          <span className="product-emoji" role="img" aria-label={product.name}>
            {product.emoji}
          </span>
        )}

        <div className="badge-group">
          {product.isNew && <span className="badge badge-new">Baru</span>}
          {product.originalPrice && (
            <span className="badge badge-discount">Diskon</span>
          )}
          {isOutOfStock && (
            <span className="badge badge-out-of-stock">Stok Habis</span>
          )}
        </div>

        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label="Simpan ke favorit"
          title={isFavorite ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="badge badge-category">{product.category}</span>
          <span className="stock-text">Stok: {product.stock}</span>
        </div>

        <h3 className="product-title" onClick={() => onSelectProduct(product)}>
          {product.name}
        </h3>

        <div className="swatch-row">
          {product.variants
            ? product.variants.map((variant) => (
                <span
                  key={variant.name}
                  className="variant-pill-mini"
                  title={variant.name}
                >
                  <span
                    className="color-dot"
                    style={{ backgroundColor: variant.colorHex }}
                  />
                  {variant.name}
                </span>
              ))
            : product.colors.map((hex) => (
                <span
                  key={hex}
                  className="color-dot"
                  style={{ backgroundColor: hex }}
                  title={hex}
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
            type="button"
            className="btn-detail"
            onClick={() => onSelectProduct(product)}
          >
            Lihat Detail
          </button>
          <button
            type="button"
            className="btn-cart"
            disabled={isOutOfStock}
            onClick={() => onAddToCart(product, defaultColor, defaultSize)}
          >
            {isOutOfStock ? 'Habis' : '+ Keranjang'}
          </button>
        </div>
      </div>
    </article>
  );
}