import { Filter } from './filter';
import styles from './searchbar.module.css';

export function SearchBar() {
  return (
    <section className={styles.searchbar}>
      <form className={styles.searchbar__form} onSubmit={(e) => e.preventDefault()}>
        <div className={styles.searchbar__inputWrapper}>
          <input
            type="text"
            placeholder="Search by name..."
            className={styles.searchbar__input}
            aria-label="Search character"
          />
        </div>
        <div className={styles.searchbar__filters}>
          <Filter type="Status" />
          <Filter type="Species" />
        </div>
      </form>
    </section>
  );
}
