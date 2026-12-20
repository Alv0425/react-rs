export interface ApiInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export type CharacterStatus = 'Alive' | 'Dead' | 'unknown';
export type CharacterGender = 'Female' | 'Male' | 'Genderless' | 'unknown';

export interface CharacterOrigin {
  name: string;
  url: string;
}

export interface CharacterLocation {
  name: string;
  url: string;
}

export interface CharacterInfo {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  image: string;
  origin: CharacterOrigin;
  location: CharacterLocation;
  episode: string[];
  url: string;
  created: string;
}

export interface CharactersResponse {
  info: ApiInfo;
  results: CharacterInfo[];
  error: string;
  errorType?: string;
  isRateLimited: boolean;
  retryAfter?: number;
}

export interface ApiQueryParams {
  status?: CharacterStatus;
  species?: string;
  type?: string;
  gender?: CharacterGender;
}

export interface ApiErrorResponse {
  error: string;
}
