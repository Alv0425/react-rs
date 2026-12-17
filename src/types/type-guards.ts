import { hasRequiredProps } from '../utils/hasRequiredProps';
import type {
  ApiErrorResponse,
  ApiInfo,
  CharacterGender,
  CharacterInfo,
  CharacterLocation,
  CharacterOrigin,
  CharactersResponse,
  CharacterStatus,
} from './api-types';

function isCharacterStatus(obj: unknown): obj is CharacterStatus {
  return typeof obj === 'string' && (obj === 'Alive' || obj === 'Dead' || obj === 'unknown');
}

function isCharacterGender(obj: unknown): obj is CharacterGender {
  return (
    typeof obj === 'string' &&
    (obj === 'Female' || obj === 'Male' || obj === 'Genderless' || obj === 'unknown')
  );
}

function isEpisode(obj: unknown): boolean {
  if (typeof obj !== 'object' || obj === null) return false;
  if (!Array.isArray(obj)) return false;
  for (const item of obj) {
    if (!(typeof item === 'string')) return false;
  }
  return true;
}

function isCharacterLocation(obj: unknown): obj is CharacterLocation {
  return hasRequiredProps(obj, {
    name: 'string',
    url: 'string',
  });
}

function isCharacterOrigin(obj: unknown): obj is CharacterOrigin {
  return isCharacterLocation(obj);
}

export function isCharacterInfo(obj: unknown): obj is CharacterInfo {
  if (typeof obj !== 'object' || obj === null) return false;
  if (
    !hasRequiredProps(obj, {
      id: 'number',
      name: 'string',
      species: 'string',
      type: 'string',
      image: 'string',
      url: 'string',
      created: 'string',
    })
  )
    return false;

  if (!('status' in obj) || !isCharacterStatus(obj.status)) return false;
  if (!('gender' in obj) || !isCharacterGender(obj.gender)) return false;
  if (!('location' in obj) || !isCharacterLocation(obj.location)) return false;
  if (!('origin' in obj) || !isCharacterOrigin(obj.origin)) return false;
  if (!('episode' in obj) || !isEpisode(obj.episode)) return false;

  return true;
}

function isApiInfo(obj: unknown): obj is ApiInfo {
  if (typeof obj !== 'object' || obj === null) return false;
  if (
    !hasRequiredProps(obj, {
      count: 'number',
      pages: 'number',
    })
  )
    return false;
  if (!('next' in obj) || !(obj.next === null || typeof obj.next === 'string')) return false;
  if (!('prev' in obj) || !(obj.prev === null || typeof obj.prev === 'string')) return false;

  return true;
}

export function isCharacterResponse(obj: unknown): obj is CharactersResponse {
  if (typeof obj !== 'object' || obj === null) return false;
  if (!('info' in obj) || !isApiInfo(obj.info)) return false;
  if (!('results' in obj) || !Array.isArray(obj.results)) return false;
  for (const result of obj.results) {
    if (!isCharacterInfo(result)) return false;
  }
  return true;
}

export function isApiErrorResponse(obj: unknown): obj is ApiErrorResponse {
  if (typeof obj !== 'object' || obj === null) return false;
  return hasRequiredProps(obj, { error: 'string' });
}
