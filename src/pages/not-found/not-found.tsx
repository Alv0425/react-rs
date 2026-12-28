import { Link } from 'react-router';
import styles from './not-found.module.css';

export function NotFound() {
  return (
    <section className={styles.notFound}>
      <h1 className={styles.notFound__title}>NOT FOUND</h1>
      <Link className={styles.notFound__button} to="/react-rs/state-management/">
        ← Return to Shop
      </Link>
    </section>
  );
}
