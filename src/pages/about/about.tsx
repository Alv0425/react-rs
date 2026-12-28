import styles from './about.module.css';

export function About() {
  return (
    <section className={styles.about}>
      <h2 className={styles.about__title}>ABOUT MINI SHOP</h2>
      <p className={styles.about__paragraph}>
        This is a fake shop =) It&apos;s just a practice project for a course at Rolling Scopes
        School.
      </p>
      <p className={styles.about__paragraph}>
        The project is built using React and TypeScript. Zustand is used for catalog state
        management, and React Context for the theme switcher. Product data and images are fetched
        from a `products.json` file.
      </p>
    </section>
  );
}
