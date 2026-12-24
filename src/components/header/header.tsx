import { useContext } from 'react';
import styles from './header.module.css';
import { ThemeContext } from '../../theme-context/theme-context';
import SunIcon from '../../assets/icons/sun.svg?react';
import MoonIcon from '../../assets/icons/moon.svg?react';

export function Header() {
  const context = useContext(ThemeContext);
  if (!context) return;
  const { theme, switchTheme } = context;
  return (
    <header className={styles.header}>
      <div className={styles.header__container}>
        <h1 className={styles.header__title}>Mini shop</h1>
        <div className={styles.header__controls}>
          <button
            aria-label="theme-toggler"
            type="button"
            onClick={switchTheme}
            className={`${styles.header__themeToggler} ${styles[theme]}`}
          >
            <span className={styles.header__themeTogglerCircle}></span>
            <SunIcon className={styles.header__themeTogglerIconLight} />
            <MoonIcon className={styles.header__themeTogglerIconDark} />
          </button>
        </div>
      </div>
    </header>
  );
}
