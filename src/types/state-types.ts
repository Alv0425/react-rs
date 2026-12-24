export const themes = ['light', 'dark'] as const;

export type ThemeType = (typeof themes)[number];

export interface IThemeContext {
  theme: ThemeType;
  switchTheme: () => void;
}
