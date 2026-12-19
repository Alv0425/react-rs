import { useSearchParams } from 'react-router-dom';
import { Filter } from './filter';
import styles from './searchbar.module.css';
import { handleSearchSubmit } from './submitHandler';

export function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();

  const currentName = searchParams.get('name') ?? '';
  const currentStatus = searchParams.get('status') ?? '';
  const currentSpecies = searchParams.get('species') ?? '';

  return (
    <section className={styles.searchbar}>
      <form
        className={styles.searchbar__form}
        onSubmit={(e) => handleSearchSubmit(e, setSearchParams)}
      >
        <div className={styles.searchbar__inputWrapper}>
          <input
            type="search"
            name="name"
            defaultValue={currentName}
            placeholder="Search by name..."
            className={styles.searchbar__input}
            aria-label="Search character"
          />
        </div>
        <div className={styles.searchbar__filters}>
          <Filter type="Status" value={currentStatus} />
          <Filter type="Species" value={currentSpecies} />
        </div>
      </form>
    </section>
  );
}
