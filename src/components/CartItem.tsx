import type { CartItemType } from '../types/product';
import { formatRupiah } from '../data/products';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (keyId: string, delta: number) => void;
  onRemoveItem: (keyId: string) => void;
}

export function CartItem({
  item,
  onUpdateQuantity,
  onRemoveItem,
}: CartItemProps) {
  const { product, selectedColor, selectedSize, quantity } = item;
  const lineKey = `${product.id}-${selectedColor}-${selectedSize}`;

  return (
    <div className="cart-item">
      <div
        className="cart-item-icon"
        style={{ background: product.surfaceTint }}
      >
        {product.emoji}
      </div>

      <div className="cart-item-info">
        <h4>{product.name}</h4>
        <div className="cart-variant-meta">
          <span>Size: {selectedSize}</span>
          <span>•</span>
          <span
            className="mini-swatch"
            style={{ backgroundColor: selectedColor }}
          />
        </div>
        <p>{formatRupiah(product.price)}</p>

        <div className="qty-controls">
          <button onClick={() => onUpdateQuantity(lineKey, -1)}>-</button>
          <span>{quantity}</span>
          <button
            disabled={quantity >= product.stock}
            onClick={() => onUpdateQuantity(lineKey, 1)}
          >
            +
          </button>
        </div>
      </div>

      <button
        className="remove-item-btn"
        onClick={() => onRemoveItem(lineKey)}
        title="Hapus item"
      >
        ✕
      </button>
    </div>
  );
}