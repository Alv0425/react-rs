import { act, renderHook } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useSearchBar } from './useSearchBar';
import { MemoryRouter } from 'react-router-dom';
import * as useCooldown from './useCooldown';

const createWrapper = (initialEntries = ['/']) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
  );
  Wrapper.displayName = 'TestWrapper';
  return Wrapper;
};

const createMockFormEvent = (values: Record<string, string>) => {
  const form = document.createElement('form');
  Object.entries(values).forEach(([name, value]) => {
    const input = document.createElement('input');
    input.name = name;
    input.value = value;
    form.append(input);
  });

  return {
    preventDefault: vi.fn(),
    currentTarget: form,
  } as unknown as React.SubmitEvent<HTMLFormElement>;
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

describe('handleSearchSubmit', () => {
  it('updates URL search params on submit', () => {
    const { result } = renderHook(() => useSearchBar({}), {
      wrapper: createWrapper(['/?page=3']),
    });

    const event = createMockFormEvent({
      search: 'Morty',
      status: 'Alive',
      species: 'Human',
    });

    act(() => {
      result.current.handleSearchSubmit(event);
    });

    expect(event.preventDefault).toHaveBeenCalled();
    expect(result.current.currentSearch).toBe('Morty');
    expect(result.current.currentStatus).toBe('Alive');
    expect(result.current.currentSpecies).toBe('Human');
  });

  it('removes parameters from URL if form inputs are empty or contain only spaces', () => {
    const { result } = renderHook(() => useSearchBar({}), {
      wrapper: createWrapper(['/?search=Rick&status=Alive&species=Human&page=2']),
    });

    const event = createMockFormEvent({
      search: '   ',
      status: '',
      species: '',
    });

    act(() => {
      result.current.handleSearchSubmit(event);
    });

    expect(result.current.currentSearch).toBe('');
    expect(result.current.currentStatus).toBe('');
    expect(result.current.currentSpecies).toBe('');
  });
});

describe('Rate limiting and cooldown', () => {
  it('triggers startCooldown when isRateLimited is true', () => {
    const startCooldownMock = vi.fn();
    vi.spyOn(useCooldown, 'useCooldown').mockReturnValue({
      timeLeft: 5,
      isCoolDown: false,
      startCooldown: startCooldownMock,
    });

    renderHook(() => useSearchBar({ isRateLimited: true, retryAfter: 10 }), {
      wrapper: createWrapper(),
    });

    expect(startCooldownMock).toHaveBeenCalledWith(10);
  });

  it('blocks search submit when isCoolDown is true', () => {
    vi.spyOn(useCooldown, 'useCooldown').mockReturnValue({
      timeLeft: 5,
      isCoolDown: true,
      startCooldown: vi.fn(),
    });

    const { result } = renderHook(() => useSearchBar({}), {
      wrapper: createWrapper(['/?search=oldsearch']),
    });

    const event = createMockFormEvent({ search: 'new' });

    act(() => {
      result.current.handleSearchSubmit(event);
    });

    expect(event.preventDefault).toHaveBeenCalled();
    expect(result.current.currentSearch).toBe('oldsearch');
  });
});
