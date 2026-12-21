import { ENDPOINTS } from '../api/api-defaults';
import type { ApiQueryParams, CharactersResponse } from '../types/api-types';

const DEFAULT_RETRY_AFTER_SEC = 5;

/**
 * Returns valid CharactersResponse object with empty results and info about errors
 *
 * @param error - error message string
 * @param isRateLimited - true if error was caused by rate limiting
 * @param errorType - string, error code or unknown
 * @param retryAfter - seconds
 *
 */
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

/**
 * returns api URL string for fetching characters from Rick and Morty API
 *
 * @param page - page number
 * @param name - search query (name of character)
 * @param filters - filters (status and/or species)
 * @returns formatted URL string with search parameters
 *
 */
export function buildCharactersUrl(page: number, name: string, filters: ApiQueryParams): string {
  const searchParams = new URLSearchParams({
    page: page.toString(),
    name: name.trim(),
    ...filters,
  });
  return `${ENDPOINTS.character}?${searchParams.toString()}`;
}

/**
 * helper that delays execution for a given duration
 *
 * @param ms - delay in milliseconds
 *
 */
export const setDelay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
