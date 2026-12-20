import { useSearchParams, type SetURLSearchParams } from 'react-router-dom';
import { useCooldown } from './useCooldown';
import { useEffect } from 'react';

interface UseSearchBarOptions {
  isRateLimited?: boolean;
  retryAfter?: number;
}

const searchSubmit = (
  e: React.SubmitEvent<HTMLFormElement>,
  isCoolDown: boolean,
  setSearchParams: SetURLSearchParams,
) => {
  e.preventDefault();
  if (isCoolDown) return;
  const formData = new FormData(e.currentTarget);

  const name = formData.get('name');
  const status = formData.get('status');
  const species = formData.get('species');

  setSearchParams((prev) => {
    const nextParams = new URLSearchParams(prev);
    nextParams.set('page', '1');

    if (typeof name === 'string' && name.trim()) {
      nextParams.set('name', name.trim());
    } else {
      nextParams.delete('name');
    }

    if (typeof status === 'string' && status.trim()) {
      nextParams.set('status', status.trim());
    } else {
      nextParams.delete('status');
    }

    if (typeof species === 'string' && species.trim()) {
      nextParams.set('species', species.trim());
    } else {
      nextParams.delete('species');
    }

    return nextParams;
  });
};

export function useSearchBar({ isRateLimited = false, retryAfter = 5 }: UseSearchBarOptions) {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentName = searchParams.get('name') ?? '';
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
    currentName,
    currentStatus,
    currentSpecies,
    handleSearchSubmit,
    isCoolDown,
    timeLeft,
  };
}
