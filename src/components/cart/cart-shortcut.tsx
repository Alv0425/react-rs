import BagIcon from '../../assets/icons/bag.svg?react';
import OpenIcon from '../../assets/icons/open.svg?react';
import styles from './cart.module.css';

export function CartShortCut({
  totalItems,
  totalPrice,
  setIsCartOpen,
}: {
  totalItems: number;
  totalPrice: string;
  setIsCartOpen: (state: boolean) => void;
}) {
  return (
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
  );
}
