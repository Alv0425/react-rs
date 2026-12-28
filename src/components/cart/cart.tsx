import { useState } from 'react';
import { useMiniShopStore } from '../../store/store';
import { CartItem } from './cart-item';
import BagIcon from '../../assets/icons/bag.svg?react';
import OpenIcon from '../../assets/icons/open.svg?react';
import styles from './cart.module.css';
import { useCartItems, useSelectTotalCount, useSelectTotalPrice } from '../../store/selectors';

export function Cart() {
  const cartItems = useCartItems();
  const totalItems = useSelectTotalCount();
  const totalPrice = useSelectTotalPrice().toFixed(2);
  const clearCart = useMiniShopStore((state) => state.clearCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <div
      data-testid="cart"
      className={`${styles.cart} ${isCartOpen ? styles.cart_open : styles.cart_closed}`}
    >
      <div className={styles.cart__shortcut}>
        <BagIcon className={styles.cart__shortcutIcon} />
        <div className={styles.cart__shortcutDetails}>
          <h3>Cart · {totalItems} items</h3>
          <p>${totalPrice} total</p>
        </div>
        <button className={styles.cart__showCartButton} onClick={() => setIsCartOpen(true)}>
          View cart <OpenIcon className={styles.cart__buttonIcon} />
        </button>
      </div>
      <div className={styles.cart__header}>
        <h2 className={styles.cart__title}>Cart</h2>
        <p data-testid="cart-badge" className={styles.cart__badge}>
          {totalItems} items
        </p>
        <button className={styles.cart__closeBtn} onClick={() => setIsCartOpen(false)}>
          ✕
        </button>
      </div>
      <ul className={styles.cart__list}>
        {cartItems.map((item) => (
          <CartItem key={item.product.id} product={item.product} quantity={item.quantity} />
        ))}
      </ul>
      {totalItems > 0 && (
        <button onClick={clearCart} type="button" className={styles.cart__remove}>
          Clear cart
        </button>
      )}
      <div className={styles.cart__footer}>
        <p>Total:</p>
        <p>${totalPrice}</p>
      </div>
    </div>
  );
}
