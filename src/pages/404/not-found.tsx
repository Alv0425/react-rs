import { Link } from 'react-router-dom';
import styles from './not-found.module.css';

export function NotFound() {
  return (
    <section className={styles.notFound}>
      <p className={styles.notFound__label}>ERROR 404</p>
      <h1 className={styles.notFound__title}>Page not found</h1>
      <p className={styles.notFound__paragraph}>
        This page doesn’t exist. Head back to the catalog to keep exploring.
      </p>
      <Link className={styles.notFound__link} to="/characters">
        ← Back to catalog
      </Link>
    </section>
  );
}
