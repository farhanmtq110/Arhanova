import type { CartItemType } from '../types/product';
import { formatRupiah } from '../data/products';
import { CartItem } from './CartItem';

interface CartProps {
  isOpen: boolean;
  items: CartItemType[];
  onClose: () => void;
  onUpdateQuantity: (keyId: string, delta: number) => void;
  onRemoveItem: (keyId: string) => void;
  onClearCart: () => void;
}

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

  const handleCheckout = () => {
    alert(
      `Pesanan Arhanova berhasil dicatat!\nTotal: ${formatRupiah(totalPrice)}`
    );
    onClearCart();
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Keranjang Arhanova</h3>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Keranjang masih kosong.</p>
              <span>Pilih parfum, baju, celana, atau sepatu di Arhanova.</span>
            </div>
          ) : (
            items.map((item) => {
              const lineKey = `${item.product.id}-${item.selectedColor}-${item.selectedSize}`;
              return (
                <CartItem
                  key={lineKey}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemoveItem={onRemoveItem}
                />
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="total-row">
              <span>Total</span>
              <strong>{formatRupiah(totalPrice)}</strong>
            </div>
            <button className="btn-checkout" onClick={handleCheckout}>
              Checkout Sekarang
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}