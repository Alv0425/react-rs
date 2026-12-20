import styles from './about-page.module.css';

export function About() {
  return (
    <>
      <section className={styles.about__banner}>
        <p className={styles.about__bannerLabel}>RICK & MORTY / ABOUT</p>
        <h1 className={styles.about__bannerTitle}>About this app</h1>
        <p className={styles.about__bannerParagraph}>
          A Rick & Morty character catalog: a RS school study project..
        </p>
      </section>
      <div className={styles.about__infoWrapper}>
        <section className={styles.about__section}>
          <p className={styles.about__label}>01 / AUTHOR</p>
          <h2 className={styles.about__title}>About the author</h2>
          <p className={styles.about__paragraph}>
            Hi! I&#39;m Alena. I started this course a few years ago. Hopefully I make it all the
            way through this time! xD
          </p>
          <a className={styles.about__link} href="https://github.com/Alv0425">
            My github is there
          </a>
        </section>
        <section className={styles.about__section}>
          <p className={styles.about__label}>02 / APP</p>
          <h2 className={styles.about__title}>Project details</h2>
          <p className={styles.about__paragraph}>
            This is a study project completed as a task for The Rolling Scopes School course.
          </p>
          <p className={styles.about__paragraph}>
            {' '}
            It&#39;s a character catalog SPA built with React Router and TypeScript. Data fetched
            from the Rick and Morty API.
          </p>
          <a className={styles.about__link} href="https://rs.school/courses/reactjs">
            Rolling Scopes School
          </a>
          <a className={styles.about__link} href="https://rickandmortyapi.com/">
            rickandmortyapi.com
          </a>
        </section>
      </div>
    </>
  );
}
