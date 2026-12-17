import type { ApiQueryParams, CharacterInfo, CharactersResponse } from '../types/api-types';
import { isApiErrorResponse, isCharacterInfo, isCharacterResponse } from '../types/type-guards';
import { ENDPOINTS } from './api-defaults';

async function handleErrorResponse(response: Response): Promise<never> {
  const errorBody: unknown = await response.json();

  if (isApiErrorResponse(errorBody)) {
    throw new Error(errorBody.error);
  }
  throw new Error(`Error: ${response.status}`);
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
