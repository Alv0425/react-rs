import { NavLink } from 'react-router-dom';
import styles from './header.module.css';

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.header__link} ${styles.header__link_active}` : styles.header__link;

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <div className={styles.header__logo}>
          <NavLink to="/" className={styles.header__logoLink}>
            <span className={styles.header__logoIcon}></span>
            <span>Rick & Morty</span>
          </NavLink>
        </div>
        <nav aria-label="Primary navigation" className={styles.header__navigation}>
          <NavLink to="/characters?page=1" className={getLinkClass}>
            Catalog
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
