import { useSearchParams } from 'react-router-dom';
import { useCooldown } from './useCooldown';
import { useEffect } from 'react';
import { searchSubmit } from '../utils/searchSubmit';

interface UseSearchBarOptions {
  isRateLimited?: boolean;
  retryAfter?: number;
}

/**
 * custom hook for managing search bar inputs, URL query parameters,
 * and rate-limiting cooldown timer
 *
 * @param options -  isRateLimited state and retryAfter delay (for cooldown)
 * @returns object containing:
 * - `currentSearch`: active 'search' parameter from URL search params
 * - `currentStatus`: active 'status' parameter from URL search params
 * - `currentSpecies`: active 'species' parameter from URL search params
 * - `handleSearchSubmit`: form submission handler
 * - `isCoolDown`: true if cooldown is active
 * - `timeLeft`: cooldown time left
 *
 */
export function useSearchBar({ isRateLimited = false, retryAfter = 5 }: UseSearchBarOptions) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentSearch = searchParams.get('search') ?? '';
  const currentStatus = searchParams.get('status') ?? '';
  const currentSpecies = searchParams.get('species') ?? '';

  const { timeLeft, isCoolDown, startCooldown } = useCooldown(retryAfter);

  useEffect(() => {
    if (isRateLimited) {
      startCooldown(retryAfter);
    }
  }, [isRateLimited, retryAfter, startCooldown]);

  const handleSearchSubmit = (e: React.SubmitEvent<HTMLFormElement>) =>
    searchSubmit(e, isCoolDown, setSearchParams);

  return {
    currentSearch,
    currentStatus,
    currentSpecies,
    handleSearchSubmit,
    isCoolDown,
    timeLeft,
  };
}
