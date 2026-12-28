import { useState } from 'react';
import { useMiniShopStore } from '../../store/store';
import { CartItem } from './cart-item';
import styles from './cart.module.css';
import { useCartItems, useSelectTotalCount, useSelectTotalPrice } from '../../store/selectors';
import { CartShortCut } from './cart-shortcut';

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
      <CartShortCut totalItems={totalItems} totalPrice={totalPrice} setIsCartOpen={setIsCartOpen} />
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
