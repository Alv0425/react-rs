import { useState, useEffect, useCallback } from 'react';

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
