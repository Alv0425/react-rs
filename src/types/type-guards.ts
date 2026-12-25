import { hasRequiredProps } from '../utils/has-required-props';
import type { IProductInfo } from './products-types';
import type { CartDict, IErrorResponse, ProductsDict, ThemeType } from './state-types';

export function isTheme(value: unknown): value is ThemeType {
  return typeof value === 'string' && (value === 'dark' || value === 'light');
}

export function isProductInfo(value: unknown): value is IProductInfo {
  return hasRequiredProps(value, {
    id: 'number',
    title: 'string',
    description: 'string',
    price: 'number',
    imgURL: 'string',
  });
}

function isNumber(val: unknown): val is number {
  return typeof val === 'number' && Number.isInteger(val) && val > 0;
}

const isValidIDKey = (key: string): boolean => /^[1-9]\d*$/u.test(key);

export function isIdKeyedRecordOfType<T>(
  value: unknown,
  typeGuard: (v: unknown) => v is T,
): value is Record<string, T> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return Object.entries(value).every(([key, val]) => {
    return isValidIDKey(key) && typeGuard(val);
  });
}

function isArrayOfType<T>(value: unknown, typeGuard: (item: unknown) => item is T): value is T[] {
  return Array.isArray(value) && value.every((item) => typeGuard(item));
}

export function isCart(value: unknown): value is CartDict {
  return isIdKeyedRecordOfType<number>(value, isNumber);
}

export function isProducts(value: unknown): value is ProductsDict {
  return isIdKeyedRecordOfType<IProductInfo>(value, isProductInfo);
}

export function isProductsArray(value: unknown): value is IProductInfo[] {
  return isArrayOfType<IProductInfo>(value, isProductInfo);
}

export function isErrorResponse(value: unknown): value is IErrorResponse {
  return hasRequiredProps(value, { error: 'string' });
}

export function sanitizeCart(value: unknown) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return {} as CartDict;
  }

  const sanitizedCart: CartDict = {};

  for (const [key, val] of Object.entries(value)) {
    if (isValidIDKey(key) && isNumber(val)) {
      sanitizedCart[Number(key)] = val;
    }
  }

  return sanitizedCart;
}

export function hasCartProp(value: unknown): value is { cart: unknown } {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'cart' in value;
}
