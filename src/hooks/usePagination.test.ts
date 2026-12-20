import { act, renderHook } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { usePagination } from './usePagination';

const mockSetSearchParams = vi.fn();
let mockNavigationState = 'idle';
let mockSearchParams = new URLSearchParams();

vi.mock('react-router-dom', () => ({
  useNavigation: () => ({ state: mockNavigationState }),
  useSearchParams: () => [mockSearchParams, mockSetSearchParams],
}));

describe('usePagination', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockNavigationState = 'idle';
    mockSearchParams = new URLSearchParams();
  });

  it('Returns null if totalPages <= 1', () => {
    const { result: resultZero } = renderHook(() => usePagination(0));
    expect(resultZero.current).toBeNull();

    const { result: resultOne } = renderHook(() => usePagination(1));
    expect(resultOne.current).toBeNull();
  });

  it('Returns correct default values', () => {
    const { result } = renderHook(() => usePagination(10));

    expect(result.current).not.toBeNull();
    expect(result.current?.currentPage).toBe(1);
    expect(result.current?.isLoading).toBe(false);
    expect(result.current?.pageNumbers).toBeDefined();
  });

  it('Reads page from searchParams', () => {
    mockSearchParams = new URLSearchParams('page=3');

    const { result } = renderHook(() => usePagination(10));

    expect(result.current?.currentPage).toBe(3);
  });

  it('Setting isLoading = true when navigation.state === "loading"', () => {
    mockNavigationState = 'loading';

    const { result } = renderHook(() => usePagination(10));

    expect(result.current?.isLoading).toBe(true);
  });
});

describe('usePagination', () => {
  it('updates URL params when calling handlePageChange', () => {
    const { result } = renderHook(() => usePagination(10));

    act(() => result.current?.handlePageChange(2));

    expect(mockSetSearchParams).toHaveBeenCalledTimes(1);

    const updater = mockSetSearchParams.mock.calls[0][0];
    const prevParams = new URLSearchParams('name=rick');
    const updatedParams = updater(prevParams);

    expect(updatedParams.get('page')).toBe('2');
    expect(updatedParams.get('name')).toBe('rick');
  });
});
