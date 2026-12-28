import type { IProductInfo } from './products-types';

export const themes = ['light', 'dark'] as const;

export type ThemeType = (typeof themes)[number];

export interface IThemeContext {
  theme: ThemeType;
  switchTheme: () => void;
}

export type ProductsDict = Record<string, IProductInfo>;
export type CartDict = Record<string, number>;

export interface IShopState {
  products: ProductsDict;
  cart: CartDict;
  isLoading: boolean;
  error: string | null;
}

export interface ICatalogActions {
  setProducts: () => Promise<void>;
}

export interface ICartActions {
  addItem: (id: number) => void;
  setItemQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export interface IErrorResponse {
  error: string;
}
