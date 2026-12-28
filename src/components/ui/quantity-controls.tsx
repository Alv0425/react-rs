import { useMiniShopStore } from '../../store/store';
import styles from './quantity-controls.module.css';

export function QuantityControls({ productId, quantity }: { productId: number; quantity: number }) {
  const setQuantity = useMiniShopStore((state) => state.setItemQuantity);
  return (
    <div className={styles.quantityControls}>
      <button
        type="button"
        onClick={() => setQuantity(productId, quantity - 1)}
        className={styles.quantityControls__button}
      >
        -
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        onClick={() => setQuantity(productId, quantity + 1)}
        className={styles.quantityControls__button}
      >
        +
      </button>
    </div>
  );
}
