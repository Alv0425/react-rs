import { mockProducts } from '../mocks';
import {
  isErrorResponse,
  isProductInfo,
  isProducts,
  isProductsArray,
  isTheme,
  sanitizeCart,
} from './type-guards';

const validProduct = mockProducts[0];

describe('sanitizeCart', () => {
  it('pass valid positive integer IDs and quantities and removing invalid entries', () => {
    const dirtyCart = {
      '1': 2,
      '2': 2,
      '0': 1,
      '-5': 1,
      '01': 1,
      fgh: 1,
      '': 1,
      '3': 0,
      '4': -2,
      '5': 1.5,
      '6': Number.NaN,
      '7': Number.POSITIVE_INFINITY,
      '8': 'ryty',
    };

    expect(sanitizeCart(dirtyCart)).toEqual({
      1: 2,
      2: 2,
    });
  });

  it('returns an empty cart object for invalid inputs', () => {
    expect(sanitizeCart(null)).toEqual({});
    expect(sanitizeCart([])).toEqual({});
    expect(sanitizeCart([1, 2])).toEqual({});
    expect(sanitizeCart('invalid')).toEqual({});
    expect(sanitizeCart(42)).toEqual({});
  });
});

describe('isTheme', () => {
  it('returns true for "dark" and "light"', () => {
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('light')).toBe(true);
  });

  it('returns false for invalid strings or non-strings', () => {
    expect(isTheme('cvb')).toBe(false);
    expect(isTheme('')).toBe(false);
    expect(isTheme(null)).toBe(false);
    expect(isTheme(123)).toBe(false);
  });
});

describe('isProductInfo', () => {
  it('returns true for a valid product object', () => {
    expect(isProductInfo(validProduct)).toBe(true);
  });

  it('returns false when required properties are missing or have wrong types', () => {
    expect(isProductInfo({ ...validProduct, id: 'sdf' })).toBe(false);
    expect(isProductInfo({ ...validProduct, price: 'sdf' })).toBe(false);
    const { title, ...missingTitle } = validProduct;
    expect(isProductInfo(missingTitle)).toBe(false);
    expect(isProductInfo(title)).toBe(false);
    expect(isProductInfo(null)).toBe(false);
  });
});

describe('isProductsArray', () => {
  it('returns true for an array of valid products or an empty array', () => {
    expect(isProductsArray(mockProducts)).toBe(true);
    expect(isProductsArray([])).toBe(true);
  });

  it('returns false if any element is invalid or input is not an array', () => {
    expect(isProductsArray([validProduct, { id: 2 }])).toBe(false);
    expect(isProductsArray(null)).toBe(false);
  });
});

describe('isErrorResponse', () => {
  it('returns true when object has a string error property', () => {
    expect(isErrorResponse({ error: 'Not found' })).toBe(true);
  });

  it('returns false for missing or non-string error property', () => {
    expect(isErrorResponse({ error: 404 })).toBe(false);
    expect(isErrorResponse({ message: 'Not found' })).toBe(false);
    expect(isErrorResponse(null)).toBe(false);
  });
});

describe('isProduct', () => {
  it('validates a valid ProductsDict via isProducts', () => {
    expect(isProducts({ '1': validProduct })).toBe(true);
    expect(isProducts({ '1': validProduct, '2': { id: 2 } })).toBe(false);
    expect(isProducts({ '1': validProduct, dfg: validProduct })).toBe(false);
    expect(isProducts(null)).toBe(false);
  });
});
