import styles from './header.module.css';
import { NavigationLinks } from '../ui/navigation';
import { CartBadge } from '../cart/cart-badge';
import { ThemeToggler } from '../ui/theme-toggler';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <h1 className={styles.header__title}>Mini shop</h1>
        <NavigationLinks />
        <div className={styles.header__controls}>
          <ThemeToggler />
          <CartBadge />
        </div>
      </div>
    </header>
  );
}
