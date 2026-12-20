import type {
  ApiErrorResponse,
  ApiQueryParams,
  CharacterInfo,
  CharactersResponse,
} from '../types/api-types';
import { isCharacterInfo, isCharacterResponse } from '../types/type-guards';
import { buildCharactersUrl, getEmptyResults, setDelay } from '../utils/api-helpers';
import { getErrorResponse, isAbortError, parseRetryAfter } from '../utils/error-helpers';
import { ENDPOINTS } from './api-defaults';

const BASE_RETRY_DELAY_MS = 5000;

export async function fetchCharacters(
  page: number = 1,
  name: string,
  filters: ApiQueryParams = {},
  retries: number = 2,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const url = buildCharactersUrl(page, name, filters);

  for (let attempt = 0; attempt <= retries; attempt++) {
    const isLastAttempt = attempt === retries;
    try {
      const response = signal ? await fetch(url, { signal }) : await fetch(url);

      if (response.status === 429) {
        const delay = parseRetryAfter(response);
        if (isLastAttempt)
          return getEmptyResults('Too many requests, try later', true, `${response.status}`, delay);
        await setDelay(delay * 1000 * (attempt + 1));
        continue;
      }

      if (!response.ok) {
        const errorMessage = await getErrorResponse(response);
        return getEmptyResults(errorMessage, false, `${response.status ?? 'unknown'}`);
      }

      const results: unknown = await response.json();

      if (!isCharacterResponse(results)) {
        return getEmptyResults('Invalid response', false);
      }
      return results;
    } catch (error) {
      if (isAbortError(error)) {
        return getEmptyResults('Request aborted');
      }

      if (isLastAttempt) {
        return getEmptyResults('Network error, try later');
      }

      await setDelay(BASE_RETRY_DELAY_MS * (attempt + 1));
    }
  }
  return getEmptyResults('Network error, try later');
}

export async function fetchCharacter(id: number): Promise<CharacterInfo | ApiErrorResponse> {
  try {
    const response = await fetch(`${ENDPOINTS.character}/${id}`);

    if (!response.ok) {
      const errorMessage = await getErrorResponse(response);
      return { error: errorMessage };
    }

    const data: unknown = await response.json();

    if (!isCharacterInfo(data)) {
      return { error: 'invalid response' };
    }

    return data;
  } catch {
    return { error: 'Network error' };
  }
}
