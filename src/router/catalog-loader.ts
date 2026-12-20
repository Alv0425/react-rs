import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacters } from '../api/api-service';

export async function catalogLoader({ request }: LoaderFunctionArgs<CharacterData>) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page')) || 1;
  const name = url.searchParams.get('name') ?? '';
  const status = url.searchParams.get('status');
  const species = url.searchParams.get('species');
  let filters = {};
  if (status) filters = { ...filters, status };
  if (species) filters = { ...filters, species };

  const results = await fetchCharacters(page, name, filters, 2, request.signal);
  return results;
}
