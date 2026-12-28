import styles from './cart-badge.module.css';
import CartIcon from '../../assets/icons/bag.svg?react';
import { useSelectTotalCount, useSelectTotalPrice } from '../../store/selectors';
import { Link } from 'react-router';
export function CartBadge() {
  const totalItems = useSelectTotalCount();
  const totalPrice = useSelectTotalPrice();
  return (
    <Link
      to="/react-rs/state-management/"
      aria-label="cart badge (total items)"
      className={styles.cartBadge}
    >
      <CartIcon className={styles.cartBadge__icon} />
      <span className={styles.cartBadge__info}>
        {totalItems} · ${totalPrice.toFixed(2)}
      </span>
    </Link>
  );
}
