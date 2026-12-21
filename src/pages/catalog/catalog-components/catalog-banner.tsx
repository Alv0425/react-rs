import styles from '../character-catalog.module.css';
import Bg from '../../../assets/images/background.svg?react';

export function CatalogBanner() {
  return (
    <section className={styles.catalog__banner}>
      <Bg className={styles.catalog__bannerBackground} />
      <p className={styles.catalog__bannerLabel}>RICK & MORTY / CHARACTER DATABASE</p>
      <h1 className={styles.catalog__bannerTitle}>Character Catalog</h1>
      <p className={styles.catalog__bannerParagraph}>
        Look up characters from across the universe.
      </p>
    </section>
  );
}
