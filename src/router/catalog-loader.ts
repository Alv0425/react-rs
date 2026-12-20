import { redirect, type LoaderFunctionArgs } from 'react-router-dom';
import { fetchCharacters } from '../api/api-service';

export async function catalogLoader({ request }: LoaderFunctionArgs<CharacterData>) {
  const url = new URL(request.url);
  if (!url.searchParams.has('page')) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }
  const page = Number(url.searchParams.get('page')) || 1;
  const search = url.searchParams.get('search') ?? '';
  const status = url.searchParams.get('status');
  const species = url.searchParams.get('species');
  let filters = {};
  if (status) filters = { ...filters, status };
  if (species) filters = { ...filters, species };

  const results = await fetchCharacters(page, search, filters, 2, request.signal);

  if (results.error && page > 1) {
    url.searchParams.set('page', '1');
    return redirect(`${url.pathname}?${url.searchParams.toString()}`);
  }

  return results;
}
