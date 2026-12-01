import type { CartItemType } from '../types/product';

interface CartProps {
  isOpen: boolean;
  items: CartItemType[];
  onClose: () => void;
  onUpdateQuantity: (lineKey: string, delta: number) => void;
  onRemoveItem: (lineKey: string) => void;
  onClearCart: () => void;
}

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export function Cart({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartProps) {
  if (!isOpen) return null;

  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
        aria-label="Keranjang Belanja"
      >
        <div className="cart-header">
          <h3>Keranjang ({items.length})</h3>
          <button type="button" className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <p className="empty-cart">Keranjang Arhanova Anda masih kosong.</p>
          ) : (
            items.map((item) => {
              const lineKey = `${item.product.id}-${item.selectedColor}-${item.selectedSize}`;
              const matchedVariant = item.product.variants?.find(
                (v) => v.name === item.selectedColor
              );
              const itemImg = matchedVariant?.image || item.product.image;
              const swatchColor =
                matchedVariant?.colorHex || item.selectedColor;

              return (
                <div key={lineKey} className="cart-item">
                  <div
                    className="cart-item-icon"
                    style={{ backgroundColor: item.product.accentBg }}
                  >
                    {itemImg ? (
                      <img
                        src={itemImg}
                        alt={item.product.name}
                        className="cart-item-img"
                      />
                    ) : (
                      item.product.emoji
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h4>{item.product.name}</h4>
                    <div className="cart-variant-meta">
                      <span
                        className="mini-swatch"
                        style={{ backgroundColor: swatchColor }}
                      />
                      <span>
                        {matchedVariant
                          ? `${matchedVariant.name} • ${item.selectedSize}`
                          : `Ukuran ${item.selectedSize}`}
                      </span>
                    </div>
                    <p>{formatRupiah(item.product.price * item.quantity)}</p>
                    <div className="qty-controls">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(lineKey, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        disabled={item.quantity >= item.product.stock}
                        onClick={() => onUpdateQuantity(lineKey, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="remove-item-btn"
                    onClick={() => onRemoveItem(lineKey)}
                    aria-label="Hapus item"
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="total-row">
              <span>Total Estimasi</span>
              <strong>{formatRupiah(totalPrice)}</strong>
            </div>
            <button
              type="button"
              className="btn-checkout"
              onClick={() => {
                alert(
                  `Terima kasih! Pesanan Arhanova senilai ${formatRupiah(totalPrice)} berhasil dicatat.`
                );
                onClearCart();
                onClose();
              }}
            >
              Checkout Sekarang
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}