import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { formatRupiah } from '../data/products';
import { Badge } from './Badge';

interface DetailModalProps {
  product: Product | null;
  allProducts: Product[];
  favorites: number[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
}

export function DetailModal({
  product,
  allProducts,
  favorites,
  onClose,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
}: DetailModalProps) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0] || '#21221F');
      setSelectedSize(product.sizes[0] || 'M');
    }
  }, [product]);

  if (!product) return null;

  const isOutOfStock = product.stock === 0;
  const isFav = favorites.includes(product.id);
  const topPicks = allProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="detail-topbar">
          <span className="breadcrumb-text">
            Arhanova / {product.category} / <strong>{product.name}</strong>
          </span>
          <button className="btn-back-catalog" onClick={onClose}>
            ← Kembali ke Katalog
          </button>
        </div>

        <div className="manly-detail-grid">
          <div
            className="manly-gallery"
            style={{ background: product.surfaceTint }}
          >
            <span className="manly-hero-emoji">{product.emoji}</span>
          </div>

          <div className="manly-info">
            <div className="manly-tags">
              {product.isNew && <Badge text="NEW" variant="new" />}
              <Badge text={product.category} variant="category" />
              {isOutOfStock && <Badge text="STOK HABIS" variant="out-of-stock" />}
            </div>

            <h2 className="manly-title">{product.name}</h2>

            <div className="manly-price-row">
              <span className="manly-price">{formatRupiah(product.price)}</span>
              {product.originalPrice && (
                <span className="original-price">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="manly-desc">{product.description}</p>

            <div className="option-group">
              <span className="option-label">Color:</span>
              <div className="swatch-selector">
                {product.colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={`swatch-btn ${selectedColor === hex ? 'selected' : ''}`}
                    style={{ backgroundColor: hex }}
                    onClick={() => setSelectedColor(hex)}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            <div className="option-group">
              <span className="option-label">Size / Variant:</span>
              <div className="size-selector">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="manly-cta-row">
              <button
                type="button"
                className="btn-manly-add"
                disabled={isOutOfStock}
                onClick={() => {
                  onAddToCart(product, selectedColor, selectedSize);
                  onClose();
                }}
              >
                {isOutOfStock
                  ? 'Stok Habis'
                  : `Tambah ke Keranjang • ${formatRupiah(product.price)}`}
              </button>

              <button
                type="button"
                className={`btn-manly-fav ${isFav ? 'active' : ''}`}
                onClick={() => onToggleFavorite(product.id)}
                title="Simpan ke Favorit"
              >
                {isFav ? '♥' : '♡'}
              </button>
            </div>

            <div className="specs-box">
              <h4>Spesifikasi & Detail Produk</h4>
              <ul>
                {product.specs.map((spec, idx) => (
                  <li key={idx}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="perks-strip">
              <span>✓ Kurasi Arhanova</span>
              <span>•</span>
              <span>✓ Stok Terpantau ({product.stock})</span>
              <span>•</span>
              <span>✓ Pengiriman Aman</span>
            </div>
          </div>
        </div>

        <section className="top-picks-section">
          <div className="section-heading">
            <span className="eyebrow">BEST SELLERS</span>
            <h3>/ Top Picks For You</h3>
          </div>

          <div className="top-picks-grid">
            {topPicks.map((item) => (
              <div
                key={item.id}
                className="pick-card"
                onClick={() => onSelectProduct(item)}
              >
                <div
                  className="pick-thumb"
                  style={{ background: item.surfaceTint }}
                >
                  <span>{item.emoji}</span>
                </div>
                <p className="pick-name">{item.name}</p>
                <span className="pick-price">{formatRupiah(item.price)}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}