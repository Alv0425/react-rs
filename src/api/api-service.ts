import type { ApiQueryParams, CharacterInfo, CharactersResponse } from '../types/api-types';
import { ENDPOINTS } from './api-defaults';

export async function fetchCharacters(
  page: number = 1,
  name: string = '',
  filters: ApiQueryParams = {},
): Promise<CharactersResponse> {
  const params = {
    page: page.toString(),
    name: name.trim(),
    ...filters,
  };

  const searchParams = new URLSearchParams(params);

  const response = await fetch(`${ENDPOINTS.character}?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error(`Error occurred: ${response.status}`);
  }

  const results: CharactersResponse = await response.json();
  return results;
}

export async function fetchCharacter(id: string): Promise<CharacterInfo> {
  const response = await fetch(`${ENDPOINTS.character}${id}`);

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(`A character with id "${id}" doesn't exist`);
    }
    throw new Error(`Error: ${response.status}`);
  }

  const data: CharacterInfo = await response.json();
  return data;
}
