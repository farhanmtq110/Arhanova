import { useEffect, useState } from 'react';
import type { Product } from '../types/product';

interface DetailModalProps {
  product: Product | null;
  allProducts: Product[];
  favorites: number[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, color: string, size: string) => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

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
  const [isDescExpanded, setIsDescExpanded] = useState(false);

  useEffect(() => {
    if (product) {
      const initialOption = product.variants?.[0]?.name || product.colors[0] || '';
      setSelectedColor(initialOption);
      setSelectedSize(product.sizes[0] || '');
      setIsDescExpanded(false);
    }
  }, [product]);

  if (!product) return null;

  const isOutOfStock = product.stock === 0;
  const isFavorite = favorites.includes(product.id);
  const topPicks = allProducts.filter((item) => item.id !== product.id).slice(0, 4);

  const activeVariant = product.variants?.find(
    (variant) => variant.name === selectedColor
  );

  const activeImage = activeVariant?.image || product.image;
  const activeDescription = activeVariant?.description || product.description;
  const activeIngredients = activeVariant?.ingredients || product.ingredients;
  const activeNotes = activeVariant?.notes;

  const isLongDescription =
    activeDescription.length > 135 || Boolean(activeIngredients?.length);

  const displayTitle = activeVariant
    ? product.category === 'Parfum'
      ? `${product.name.replace('Eau de Parfum', `${activeVariant.name} EDP`)}`
      : `${product.name.split(' - ')[0]} - ${activeVariant.name}`
    : product.name;

  const toggleLabel =
    product.category === 'Parfum'
      ? isDescExpanded
        ? 'Lihat lebih sedikit ↑'
        : 'Lihat lebih banyak & ingredients ↓'
      : isDescExpanded
        ? 'Lihat lebih sedikit ↑'
        : 'Lihat lebih banyak ↓';

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div
        className="detail-sheet"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <div className="detail-topbar">
          <span className="breadcrumb-text">
            Arhanova / {product.category} / {product.name}
            {activeVariant ? ` (${activeVariant.name})` : ''}
          </span>
          <button type="button" className="btn-back-catalog" onClick={onClose}>
            ← Kembali ke Katalog
          </button>
        </div>

        <div className="manly-detail-grid">
          <div
            className="manly-gallery"
            style={{ backgroundColor: product.accentBg }}
          >
            {activeImage ? (
              <img
                src={activeImage}
                alt={
                  activeVariant
                    ? `${product.name} - ${activeVariant.name}`
                    : product.name
                }
                className="manly-hero-img"
              />
            ) : (
              <span className="manly-hero-emoji">{product.emoji}</span>
            )}
          </div>

          <div className="manly-info">
            <div className="manly-tags">
              {product.isNew && <span className="badge badge-new">NEW</span>}
              <span className="badge badge-category">{product.category}</span>
            </div>

            <h2 id="detail-title" className="manly-title">
              {displayTitle}
            </h2>

            <div className="manly-price-row">
              <span className="manly-price">{formatRupiah(product.price)}</span>
              {product.originalPrice && (
                <span className="original-price">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
            </div>

            {activeNotes && (
              <p className="variant-notes-line">
                <strong>
                  {product.category === 'Parfum' ? 'Key Notes:' : 'Highlight:'}
                </strong>{' '}
                {activeNotes}
              </p>
            )}

            <div className="manly-desc-wrapper">
              <p
                className={`manly-desc ${!isDescExpanded && isLongDescription ? 'clamped' : ''}`}
              >
                {activeDescription}
              </p>

              {isDescExpanded && activeIngredients && activeIngredients.length > 0 && (
                <div className="ingredients-box">
                  <h5>
                    {product.category === 'Parfum'
                      ? 'Ingredients / Komposisi:'
                      : 'Detail Material & Jahitan:'}
                  </h5>
                  <p>{activeIngredients.join(', ')}.</p>
                </div>
              )}

              {isLongDescription && (
                <button
                  type="button"
                  className="btn-toggle-desc"
                  onClick={() => setIsDescExpanded((prev) => !prev)}
                >
                  {toggleLabel}
                </button>
              )}
            </div>

            <div className="option-group">
              <span className="option-label">
                {product.variants
                  ? product.category === 'Parfum'
                    ? 'Varian Aroma:'
                    : 'Warna:'
                  : 'Color:'}
                {activeVariant && (
                  <strong className="selected-variant-name">
                    {' '}
                    {activeVariant.name}
                  </strong>
                )}
              </span>

              {product.variants ? (
                <div className="variant-selector">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.name}
                      type="button"
                      className={`variant-chip-btn ${selectedColor === variant.name ? 'selected' : ''}`}
                      onClick={() => setSelectedColor(variant.name)}
                    >
                      <span
                        className="variant-chip-dot"
                        style={{ backgroundColor: variant.colorHex }}
                      />
                      <span>{variant.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="swatch-selector">
                  {product.colors.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      className={`swatch-btn ${selectedColor === hex ? 'selected' : ''}`}
                      style={{ backgroundColor: hex }}
                      onClick={() => setSelectedColor(hex)}
                      aria-label={`Pilih warna ${hex}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="option-group">
              <span className="option-label">
                {product.category === 'Parfum' ? 'Volume:' : 'Size / Variant:'}
              </span>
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
                  ? 'Stok Sedang Habis'
                  : `Tambah ke Keranjang • ${formatRupiah(product.price)}`}
              </button>
              <button
                type="button"
                className={`btn-manly-fav ${isFavorite ? 'active' : ''}`}
                onClick={() => onToggleFavorite(product.id)}
                title="Simpan ke Favorit"
              >
                {isFavorite ? '♥' : '♡'}
              </button>
            </div>

            <div className="specs-box">
              <h4>Spesifikasi &amp; Detail Produk</h4>
              <ul>
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>

            <div className="perks-strip">
              <span>• Pengemasan aman &amp; rapi</span>
              <span>• Gratis tukar ukuran 7 hari</span>
              <span>• Garansi produk original</span>
            </div>
          </div>
        </div>

        <section className="top-picks-section">
          <div className="section-heading">
            <span className="eyebrow">REKOMENDASI LAINNYA</span>
            <h3>Top Picks Arhanova</h3>
          </div>

          <div className="top-picks-grid">
            {topPicks.map((item) => {
              const pickImg = item.variants?.[0]?.image || item.image;
              return (
                <div
                  key={item.id}
                  className="pick-card"
                  onClick={() => onSelectProduct(item)}
                >
                  <div
                    className="pick-thumb"
                    style={{ backgroundColor: item.accentBg }}
                  >
                    {pickImg ? (
                      <img
                        src={pickImg}
                        alt={item.name}
                        className="pick-thumb-img"
                        loading="lazy"
                      />
                    ) : (
                      <span>{item.emoji}</span>
                    )}
                  </div>
                  <p className="pick-name">{item.name}</p>
                  <span className="pick-price">{formatRupiah(item.price)}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}