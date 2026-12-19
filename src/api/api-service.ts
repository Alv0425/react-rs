import type { ApiQueryParams, CharacterInfo, CharactersResponse } from '../types/api-types';
import { isApiErrorResponse, isCharacterInfo, isCharacterResponse } from '../types/type-guards';
import { ENDPOINTS } from './api-defaults';

async function handleErrorResponse(response: Response): Promise<void> {
  let errorMessage = `Error: ${response.status}`;
  try {
    const errorBody: unknown = await response.json();
    if (isApiErrorResponse(errorBody) && errorBody.error) {
      errorMessage = errorBody.error;
    }
  } catch {}

  throw new Error(errorMessage);
}

export async function fetchCharacters(
  page: number = 1,
  name: string,
  filters: ApiQueryParams = {},
): Promise<CharactersResponse> {
  const params = {
    page: page.toString(),
    name: name.trim(),
    ...filters,
  };

  const searchParams = new URLSearchParams(params);

  const response = await fetch(`${ENDPOINTS.character}?${searchParams.toString()}`);

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) await handleErrorResponse(response);
  const results: unknown = await response.json();

  if (!isCharacterResponse(results)) {
    throw new Error(`Invalid response`);
  }
  return results;
}

export async function fetchCharacter(id: number): Promise<CharacterInfo> {
  const response = await fetch(`${ENDPOINTS.character}${id}`);

  if (!response.ok) await handleErrorResponse(response);

  const data: unknown = await response.json();

  if (!isCharacterInfo(data)) {
    throw new Error(`Invalid response`);
  }

  return data;
}
