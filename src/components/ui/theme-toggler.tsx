import { useContext } from 'react';
import styles from './theme-toggler.module.css';
import { ThemeContext } from '../../theme-context/theme-context';
import SunIcon from '../../assets/icons/sun.svg?react';
import MoonIcon from '../../assets/icons/moon.svg?react';

export function ThemeToggler() {
  const context = useContext(ThemeContext);
  if (!context) return;
  const { theme, switchTheme } = context;
  return (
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
  );
}
