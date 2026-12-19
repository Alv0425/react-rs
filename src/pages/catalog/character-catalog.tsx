import { Outlet } from 'react-router-dom';
import { SearchBar } from '../../components/ui/searchbar';
import { CatalogBanner } from './catalog-components/catalog-banner';
import styles from './character-catalog.module.css';
import { CatalogGrid } from './catalog-components/catalog-grid';
import { Pagination } from '../../components/ui/pagination';
import { mockDataCharacter } from './mock';

export function CharactersCatalog() {
  return (
    <section className={styles.catalog}>
      <CatalogBanner />
      <SearchBar />
      <div className={styles.catalog__resultsWrapper}>
        <div className={styles.catalog__searchResults}>
          <CatalogGrid characters={[mockDataCharacter]}></CatalogGrid>
          <Pagination totalPages={12} />
        </div>
        <aside className={styles.details}>
          <Outlet />
        </aside>
      </div>
    </section>
  );
}
