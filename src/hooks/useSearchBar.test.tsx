import { renderHook } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useSearchBar } from './useSearchBar';
import { MemoryRouter } from 'react-router-dom';

const createWrapper = (initialEntries = ['/']) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
  );
  Wrapper.displayName = 'TestWrapper';
  return Wrapper;
};

describe('Reading URL parameters', () => {
  it('returns empty strings when URL has no search params', () => {
    const { result } = renderHook(() => useSearchBar({}), {
      wrapper: createWrapper(['/']),
    });

    expect(result.current.currentSearch).toBe('');
    expect(result.current.currentStatus).toBe('');
    expect(result.current.currentSpecies).toBe('');
  });

  it('correctly reads search, status, and species from URL', () => {
    const { result } = renderHook(() => useSearchBar({}), {
      wrapper: createWrapper(['/?search=Rick&status=alive&species=human']),
    });

    expect(result.current.currentSearch).toBe('Rick');
    expect(result.current.currentStatus).toBe('alive');
    expect(result.current.currentSpecies).toBe('human');
  });
});
