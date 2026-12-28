import { useMiniShopStore } from '../../store/store';
import type { IProductInfo } from '../../types/products-types';
import { ProductImage } from '../ui/product-image';
import { QuantityControls } from '../ui/quantity-controls';
import styles from './cart.module.css';

export function CartItem({ product, quantity }: { product: IProductInfo; quantity: number }) {
  const setQuantity = useMiniShopStore((state) => state.setItemQuantity);
  return (
    <li data-testid="cart-item" className={styles.cart__item}>
      <div className={styles.cart__itemImageWrapper}>
        <ProductImage product={product} className={styles.cart__itemImage} />
      </div>
      <div className={styles.cart__itemDetails}>
        <div className={styles.cart__itemInfo}>
          <div className={styles.cart__itemInfoContainer}>
            <h3 className={styles.cart__itemName}>{product.title}</h3>
            <p className={styles.cart__itemPrice}>${product.price} each</p>
          </div>
          <p className={styles.cart__itemTotalPrice}>${(product.price * quantity).toFixed(2)}</p>
        </div>
        <div className={styles.cart__itemControls}>
          <QuantityControls productId={product.id} quantity={quantity} />
          <button
            className={styles.cart__remove}
            onClick={() => setQuantity(product.id, 0)}
            type="button"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
