import { Outlet } from 'react-router-dom';

export function CharactersCatalog() {
  return (
    <section>
      <h1>Character Catalog</h1>
      <Outlet />
    </section>
  );
}
