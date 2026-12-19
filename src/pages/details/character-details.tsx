import { Link, useSearchParams } from 'react-router-dom';
import styles from './character-details.module.css';

export function CharacterDetail() {
  const [searchParams] = useSearchParams();
  const search = searchParams.toString();
  const closeUrl = search ? `/characters?${search}` : '/characters';

  return (
    <div aria-label="Character details" className={styles.details__container}>
      <div className={styles.details__header}>
        <h2 className={styles.details__label}>Character details</h2>
        <Link to={closeUrl} className={styles.details__closeLink}>
          ✕
        </Link>
      </div>
    </div>
  );
}
