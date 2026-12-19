import { Outlet, useLoaderData } from 'react-router-dom';
import { SearchBar } from '../../components/ui/searchbar';
import { CatalogBanner } from './catalog-components/catalog-banner';
import styles from './character-catalog.module.css';
import { CatalogGrid } from './catalog-components/catalog-grid';
import { Pagination } from '../../components/ui/pagination';
import type { CharactersResponse } from '../../types/api-types';

export function CharactersCatalog() {
  const data = useLoaderData() as CharactersResponse;
  const totalPages = data.info.pages;
  const characters = data.results;
  return (
    <section className={styles.catalog}>
      <CatalogBanner />
      <SearchBar />
      <div className={styles.catalog__resultsWrapper}>
        <div className={styles.catalog__searchResults}>
          <CatalogGrid characters={characters}></CatalogGrid>
          <Pagination totalPages={totalPages} />
        </div>
        <aside className={styles.details}>
          <Outlet />
        </aside>
      </div>
    </section>
  );
}
