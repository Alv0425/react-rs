import { useState, useEffect, useCallback } from 'react';

/**
 * custom for managing a cooldown (used for search) timer. Created to handle multiple 429 errors
 *
 * @param delay - time in seconds,
 * @returns object containing:
 * - `timeLeft`: the number of seconds remaining on the cooldown timer (to show countdown)
 * - `isCoolDown`: true if timeLeft > 0
 * - `startCooldown`: starting cooldown
 *
 */
export function useCooldown(delay = 5) {
  const [timeLeft, setTimeLeft] = useState(0);

  const startCooldown = useCallback((seconds = delay) => setTimeLeft(seconds), [delay]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  return {
    timeLeft,
    isCoolDown: timeLeft > 0,
    startCooldown,
  };
}
