import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { useLocalStorage } from './useLocalStorage';
import { mockProducts } from '../mocks';
import { isProductsArray } from '../types/type-guards';
import type { IProductInfo } from '../types/products-types';

const TEST_KEY = 'test-key-alv0425';

beforeEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});

afterEach(() => {
  localStorage.clear();
});

describe('useLocalStorage: adding and updating storage', () => {
  it('returns initialValue and save it to localStorage when key doesnt exist', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    expect(result.current[0]).toEqual(mockProducts);
    expect(localStorage.getItem(TEST_KEY)).toBe(JSON.stringify(mockProducts));
  });

  it('reads and parse existing valid data from localStorage', () => {
    const savedProduct: IProductInfo[] = [mockProducts[0]];
    localStorage.setItem(TEST_KEY, JSON.stringify(savedProduct));

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    expect(result.current[0]).toEqual(savedProduct);
  });

  it('updates state and localStorage when setter is called', () => {
    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    const updatedProducts: IProductInfo[] = [mockProducts[0]];

    act(() => {
      result.current[1](updatedProducts);
    });

    expect(result.current[0]).toEqual(updatedProducts);
    expect(localStorage.getItem(TEST_KEY)).toBe(JSON.stringify(updatedProducts));
  });
});

describe('useLocalStorage: errors', () => {
  it('returns to initial value and show error if data fails typeGuard', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const invalidData = { name: 'dsfsdf', sfd: 'sdf' };
    localStorage.setItem(TEST_KEY, JSON.stringify(invalidData));

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    expect(result.current[0]).toEqual(mockProducts);
    expect(consoleSpy).toHaveBeenCalledWith(
      `Data from localStorage key "${TEST_KEY}" does not match expected type.`,
    );
  });

  it('returns to to initial value and show error if localStorage contains invalid JSON', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem(TEST_KEY, '{sdfd-json');

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    expect(result.current[0]).toEqual(mockProducts);
    expect(consoleSpy).toHaveBeenCalledWith(
      `Error reading localStorage key "${TEST_KEY}":`,
      expect.any(SyntaxError),
    );
  });

  it('logs error correctly', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    const { result } = renderHook(() => useLocalStorage(TEST_KEY, mockProducts, isProductsArray));

    expect(result.current[0]).toEqual(mockProducts);
    expect(consoleSpy).toHaveBeenCalledWith('Error saving to localStorage:', expect.any(Error));
  });
});
