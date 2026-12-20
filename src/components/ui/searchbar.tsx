import { Filter } from './filter';
import styles from './searchbar.module.css';
import { useSearchBar } from '../../hooks/useSearchBar';

export function SearchBar({
  isRateLimited,
  retryAfter,
}: {
  isRateLimited: boolean;
  retryAfter: number;
}) {
  const { currentSearch, currentStatus, currentSpecies, handleSearchSubmit, isCoolDown, timeLeft } =
    useSearchBar({ isRateLimited, retryAfter });

  return (
    <section className={styles.searchbar}>
      <form className={styles.searchbar__form} onSubmit={handleSearchSubmit}>
        <fieldset disabled={isCoolDown} className={styles.searchbar__form}>
          <div className={styles.searchbar__inputWrapper}>
            <input
              type="search"
              name="search"
              defaultValue={currentSearch}
              placeholder="Search by name..."
              className={styles.searchbar__input}
              aria-label="Search character"
            />
          </div>
          <div className={styles.searchbar__filters}>
            <Filter type="Status" value={currentStatus} />
            <Filter type="Species" value={currentSpecies} />
          </div>
        </fieldset>
      </form>
      {isCoolDown && (
        <span className={styles.searchbar__cooldown}>
          <span className={styles.spinner}></span>
          {` Retry after ${timeLeft}s`}
        </span>
      )}
    </section>
  );
}
