import { NavLink } from 'react-router';
import styles from './navigation.module.css';

export function NavigationLinks() {
  return (
    <nav className={styles.header__navigation}>
      <NavLink
        to="/react-rs/state-management/"
        end
        className={({ isActive }) => (isActive ? styles.navLink_active : styles.navLink)}
      >
        SHOP
      </NavLink>
      <NavLink
        to="/react-rs/state-management/about"
        className={({ isActive }) => (isActive ? styles.navLink_active : styles.navLink)}
      >
        ABOUT
      </NavLink>
    </nav>
  );
}
