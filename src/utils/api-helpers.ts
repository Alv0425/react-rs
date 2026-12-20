import { ENDPOINTS } from '../api/api-defaults';
import type { ApiQueryParams, CharactersResponse } from '../types/api-types';

const DEFAULT_RETRY_AFTER_SEC = 5;

export function getEmptyResults(
  error: string,
  isRateLimited = false,
  errorType = 'unknown',
  retryAfter = DEFAULT_RETRY_AFTER_SEC,
): CharactersResponse {
  return {
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
    error,
    errorType,
    isRateLimited,
    retryAfter,
  };
}

export function buildCharactersUrl(page: number, name: string, filters: ApiQueryParams): string {
  const searchParams = new URLSearchParams({
    page: page.toString(),
    name: name.trim(),
    ...filters,
  });
  return `${ENDPOINTS.character}?${searchParams.toString()}`;
}

export const setDelay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
