import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useCooldown } from './useCooldown';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});
describe('useCooldown', () => {
  it('returns initial state', () => {
    const { result } = renderHook(() => useCooldown(5));

    expect(result.current.timeLeft).toBe(0);
    expect(result.current.isCoolDown).toBe(false);
  });

  it('starts with default delay', () => {
    const { result } = renderHook(() => useCooldown(5));

    act(() => {
      result.current.startCooldown();
    });

    expect(result.current.timeLeft).toBe(5);
    expect(result.current.isCoolDown).toBe(true);
  });

  it('starts with custom delay', () => {
    const { result } = renderHook(() => useCooldown(5));

    act(() => {
      result.current.startCooldown(10);
    });

    expect(result.current.timeLeft).toBe(10);
    expect(result.current.isCoolDown).toBe(true);
  });
});
describe('useCooldown', () => {
  it('counting down', () => {
    const { result } = renderHook(() => useCooldown(3));

    act(() => {
      result.current.startCooldown(3);
    });

    expect(result.current.timeLeft).toBe(3);

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.timeLeft).toBe(2);
    expect(result.current.isCoolDown).toBe(true);

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(result.current.timeLeft).toBe(0);
    expect(result.current.isCoolDown).toBe(false);
  });
});
describe('useCooldown', () => {
  it('clears interval correctly', () => {
    const { result, unmount } = renderHook(() => useCooldown(5));

    act(() => {
      result.current.startCooldown(5);
    });

    unmount();

    act(() => {
      vi.advanceTimersByTime(5000);
    });
  });
});
