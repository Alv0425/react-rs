import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacter } from '../api/api-service';

export async function characterLoader({ params }: LoaderFunctionArgs<CharacterData>) {
  const isDigitsOnly = /^\d+$/u.test(`${params.id}`);

  if (!isDigitsOnly || !Number.isSafeInteger(Number(params.id)) || Number(params.id) <= 0) {
    return { error: `Invalid id: ${params.id}` };
  }

  const results = await fetchCharacter(Number(params.id));
  return results;
}
