import { isApiErrorResponse, isCharacterInfo, isCharacterResponse } from './type-guards';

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

describe('isCharacterInfo', () => {
  it('should return true for a valid CharacterInfo object', () => {
    expect(isCharacterInfo(validCharacterInfo)).toBe(true);
    expect(isCharacterInfo({ ...validCharacterInfo, episode: [] })).toBe(true);
  });

  it('should return false for invalid CharacterInfo object', () => {
    expect(isCharacterInfo(null)).toBe(false);
    expect(isCharacterInfo({})).toBe(false);
    expect(isCharacterInfo('sdf')).toBe(false);
    expect(isCharacterInfo({ ...validCharacterInfo, episode: 'ss' })).toBe(false);
    expect(isCharacterInfo({ ...validCharacterInfo, status: 'shkjhk' })).toBe(false);
    expect(isCharacterInfo({ ...validCharacterInfo, gender: 'shkjhk' })).toBe(false);
    expect(isCharacterInfo({ ...validCharacterInfo, location: { name: '' } })).toBe(false);
    expect(isCharacterInfo({ ...validCharacterInfo, origin: { name: true, url: 'ds' } })).toBe(
      false,
    );
  });
});

describe('isCharacterResponse', () => {
  it('should return true for a valid CharacterResponse object', () => {
    expect(isCharacterResponse({ info: validApiInfo, results: [validCharacterInfo] })).toBe(true);
    expect(isCharacterResponse({ info: { ...validApiInfo, prev: null }, results: [] })).toBe(true);
    expect(isCharacterResponse({ info: { ...validApiInfo, next: null }, results: [] })).toBe(true);
  });

  it('should return false for invalid CharacterResponse object', () => {
    expect(isCharacterResponse(null)).toBe(false);
    expect(isCharacterResponse('null')).toBe(false);
    expect(isCharacterResponse({ info: validApiInfo, results: [validCharacterInfo, 'ddd'] })).toBe(
      false,
    );
    expect(
      isCharacterResponse({
        info: { ...validApiInfo, prev: 45 },
        results: [validCharacterInfo, validCharacterInfo],
      }),
    ).toBe(false);
    expect(isCharacterResponse({ info: { ...validApiInfo, count: {} }, results: [] })).toBe(false);
    expect(isCharacterResponse({ info: { ...validApiInfo, pages: true }, results: [] })).toBe(
      false,
    );
  });
});

describe('isApiErrorResponse', () => {
  it('should return true for a valid errorResponse object', () => {
    expect(isApiErrorResponse({ error: 'error' })).toBe(true);
  });
  it('should return false for invalid errorResponse object', () => {
    expect(isApiErrorResponse({ rrr: 'error' })).toBe(false);
    expect(isApiErrorResponse({ error: true })).toBe(false);
    expect(isApiErrorResponse(null)).toBe(false);
  });
});
