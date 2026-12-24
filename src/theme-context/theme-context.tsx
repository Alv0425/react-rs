import { createContext, useMemo, type ReactNode } from 'react';
import { themes, type IThemeContext } from '../types/state-types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { isTheme } from '../types/type-guards';

const LOCALSTORAGE_THEME_KEY = 'alv_0425_mini_shop_theme';

export const ThemeContext = createContext<IThemeContext | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage(LOCALSTORAGE_THEME_KEY, 'light', isTheme);

  const cachedTheme = useMemo<IThemeContext>(
    () => ({
      theme,
      switchTheme: () => setTheme(theme === themes[0] ? themes[1] : themes[0]),
    }),
    [theme, setTheme],
  );

  return (
    <ThemeContext value={cachedTheme}>
      <div data-theme={theme} className="app__wrapper">
        {children}
      </div>
    </ThemeContext>
  );
}
