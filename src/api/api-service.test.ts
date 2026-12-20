import { describe, it, expect, vi } from 'vitest';
import { ENDPOINTS } from './api-defaults';
import { fetchCharacter, fetchCharacters } from './api-service';

const validCharacterInfo = {
  id: 45,
  name: 'name',
  status: 'Alive',
  species: 'string',
  type: 'string',
  gender: 'Genderless',
  image: 'string',
  origin: { name: 'string', url: 'string' },
  location: {
    name: 'string',
    url: 'string',
  },
  episode: ['string'],
  url: 'string',
  created: 'string',
};

const validApiInfo = {
  count: 34,
  pages: 3,
  next: 'string',
  prev: 'string',
};

const mockCharacterResponse = {
  info: validApiInfo,
  results: [validCharacterInfo],
};
describe('fetchCharacters', () => {
  it('returns valid response object', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => await mockCharacterResponse,
    } as Response);

    const result = await fetchCharacters(1, 'gs');

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=1&name=gs`);
    expect(result).toEqual(mockCharacterResponse);
  });
});

describe('fetchCharacters', () => {
  it('correctly applies name.trim() and joins filters correctly', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => await mockCharacterResponse,
    } as Response);

    await fetchCharacters(2, '  sdfs  ', { status: 'Alive' });

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=2&name=sdfs&status=Alive`);
  });

  it('Returns empty results if response.status === 404', async () => {
    const apiError = { error: 'There is nothing here' };

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => await apiError,
    } as Response);

    const result = await fetchCharacters(1, 'gs');

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=1&name=gs`);
    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
      error: 'There is nothing here',
      errorType: '404',
      isRateLimited: false,
      retryAfter: 5,
    });
  });
});

describe('fetchCharacters', () => {
  it('Returns empty results if error is not distinguished', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => await { sdgf: 'sdg' },
    } as Response);
    const result = await fetchCharacters(1, 'sdgf');
    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=1&name=sdgf`);
    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
      errorType: '500',
      error: 'Error: 500',
      isRateLimited: false,
      retryAfter: 5,
    });
  });

  it('Returns empty response if isCharacterResponse returns false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => await { fg: 'dg' },
    } as Response);

    const result = await fetchCharacters(1, 'sdgf');
    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=1&name=sdgf`);
    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
      isRateLimited: false,
      retryAfter: 5,
      error: 'Invalid response',
      errorType: 'unknown',
    });
  });
});
describe('fetchCharacters', () => {
  it('Returns error response when network request fails (catch block)', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Failed to fetch'));

    const result = await fetchCharacters(1, 'sdgf');

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}?page=1&name=sdgf`);
    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
      isRateLimited: false,
      retryAfter: 5,
      error: 'Network error, try later',
      errorType: 'unknown',
    });
  });
}, 15000);

describe('fetchCharacter', () => {
  it('Successfully returning character info by ID', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => await validCharacterInfo,
    } as Response);

    const result = await fetchCharacter(45);

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}/45`);
    expect(result).toEqual(validCharacterInfo);
  });

  it('Returns error response if type-guard isCharacterInfo returns false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => await { dhf: 'fdh' },
    } as Response);
    const result = await fetchCharacter(11111);

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}/11111`);
    expect(result).toEqual({ error: 'Invalid response' });
  });
});

describe('fetchCharacter: errors', () => {
  it('Returns error response with default error message if error is not distinguished', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => await { sdgf: 'sdg' },
    } as Response);

    const result = await fetchCharacter(11111);

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}/11111`);
    expect(result).toEqual({ error: 'Error: 500' });
  });

  it('Returns error response when network request fails (catch block)', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Failed to fetch'));

    const result = await fetchCharacter(11111);

    expect(fetch).toHaveBeenCalledWith(`${ENDPOINTS.character}/11111`);
    expect(result).toEqual({
      error: 'Network error',
    });
  });
});
