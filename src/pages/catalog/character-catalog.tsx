import { Outlet, useLoaderData } from 'react-router-dom';
import { SearchBar } from '../../components/ui/searchbar';
import { CatalogBanner } from './catalog-components/catalog-banner';
import styles from './character-catalog.module.css';
import { CatalogGrid } from './catalog-components/catalog-grid';
import { Pagination } from '../../components/ui/pagination';
import type { CharactersResponse } from '../../types/api-types';

export function CharactersCatalog() {
  const data = useLoaderData() as CharactersResponse;

  const { results, info, error, errorType, isRateLimited, retryAfter } = data;

  return (
    <section className={styles.catalog}>
      <CatalogBanner />
      <SearchBar isRateLimited={isRateLimited} retryAfter={retryAfter ?? 5} />

      <div className={styles.catalog__resultsWrapper}>
        <div className={styles.catalog__searchResults}>
          {error && (
            <div
              className={`${styles.catalog__searchError}${errorType ? ` ${styles[`error__${errorType}`]}` : ''}`}
            >
              {error}
            </div>
          )}
          {!error && <CatalogGrid characters={results}></CatalogGrid>}
          <Pagination totalPages={info.pages} />
        </div>
        <aside className={styles.details}>
          <Outlet />
        </aside>
      </div>
    </section>
  );
}
