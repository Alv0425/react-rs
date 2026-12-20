const BASE_URL = import.meta.env.DEV ? '/api' : 'https://rickandmortyapi.com';

export const ENDPOINTS = {
  character: `${BASE_URL}/character`,
};
