import type { ThemeType } from './state-types';

export function isTheme(value: unknown): value is ThemeType {
  return typeof value === 'string' && (value === 'dark' || value === 'light');
}
