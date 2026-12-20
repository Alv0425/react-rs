import { Link, useSearchParams } from 'react-router-dom';
import type { CharacterInfo } from '../../../types/api-types';
import styles from '../character-catalog.module.css';
import { CharacterImage } from '../../../components/ui/character-image';

export function CharacterCard({ character }: { character: CharacterInfo }) {
  const [searchParams] = useSearchParams();
  const detailUrl = `${character.id}?${searchParams.toString()}`;

  return (
    <Link to={detailUrl} className={styles.card}>
      {/* <img src={character.image} alt={character.name} className={styles.card__image} /> */}
      <CharacterImage character={character} className={styles.card__image} />
      <div className={styles.card__content}>
        <p className={styles.card__name}>{character.name}</p>
        <p className={`${styles.card__status} ${styles[character.status]}`}>
          <span className={styles.card__statusBadge}></span>
          {`${character.status} · ${character.species}`}
        </p>
      </div>
    </Link>
  );
}
