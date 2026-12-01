import type { Product } from '../types/product';

export interface CartItemData {
  key: string;
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

interface CartItemProps {
  item: CartItemData;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export function CartItem({ item, onUpdateQty, onRemove }: CartItemProps) {
  const { product, selectedColor, selectedSize, quantity, key } = item;

  const matchedVariant = product.variants?.find(
    (v: { name: string; image?: string; colorHex?: string }) =>
      v.name === selectedColor
  );
  const displayImage = matchedVariant?.image || product.image;
  const displayColorHex =
    matchedVariant?.colorHex ||
    (selectedColor.startsWith('#') ? selectedColor : undefined);

  return (
    <div className="cart-item">
      <div
        className="cart-item-icon"
        style={{ backgroundColor: product.accentBg }}
      >
        {displayImage ? (
          <img
            src={displayImage}
            alt={product.name}
            className="cart-item-img"
          />
        ) : (
          <span>{product.emoji}</span>
        )}
      </div>

      <div className="cart-item-info">
        <h4>{product.name}</h4>
        <div className="cart-variant-meta">
          {displayColorHex && (
            <span
              className="mini-swatch"
              style={{ backgroundColor: displayColorHex }}
            />
          )}
          <span>
            {selectedColor} • {selectedSize}
          </span>
        </div>
        <p>{formatRupiah(product.price * quantity)}</p>

        <div className="qty-controls">
          <button
            type="button"
            onClick={() => onUpdateQty(key, -1)}
            aria-label="Kurangi jumlah"
          >
            −
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            onClick={() => onUpdateQty(key, 1)}
            aria-label="Tambah jumlah"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="remove-item-btn"
        onClick={() => onRemove(key)}
        aria-label="Hapus item"
      >
        ✕
      </button>
    </div>
  );
}