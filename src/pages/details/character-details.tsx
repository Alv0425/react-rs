import { Link, useLoaderData, useSearchParams } from 'react-router-dom';
import styles from './character-details.module.css';
import { CharacterImage } from '../../components/ui/character-image';
import { isApiErrorResponse, isCharacterInfo } from '../../types/type-guards';

export function CharacterDetails() {
  const character = useLoaderData() as unknown;
  const isError = isApiErrorResponse(character);
  const isCharacter = isCharacterInfo(character);
  const [searchParams] = useSearchParams();
  const search = searchParams.toString();
  const closeUrl = search ? `/characters?${search}` : '/characters';

  return (
    <div data-testid="character-details" aria-label="details" className={styles.details__container}>
      <div className={styles.details__header}>
        <h2 className={styles.details__label}>Character details</h2>
        <Link to={closeUrl} className={styles.details__closeLink}>
          ✕
        </Link>
      </div>
      {isError && <div className={styles.details__error}>{character.error}</div>}
      {isCharacter && (
        <>
          <CharacterImage character={character} className={styles.details__image} />
          <p className={styles.details__id}>{`id: ${character.id}`}</p>
          <p className={styles.details__name}>{character.name}</p>
          <p className={`${styles.details__status} ${styles[character.status]}`}>
            <span className={styles.details__statusBadge}></span>
            {character.status}
          </p>
          <ul className={styles.details__info}>
            <li className={styles.details__infoItem}>
              <span className={styles.details__infoLabel}>species: </span>
              {character.species}
            </li>
            <li className={styles.details__infoItem}>
              <span className={styles.details__infoLabel}>gender: </span>
              {character.gender}
            </li>
            <li className={styles.details__infoItem}>
              <span className={styles.details__infoLabel}>location: </span>
              {character.location.name}
            </li>
            <li className={styles.details__infoItem}>
              <span className={styles.details__infoLabel}>origin: </span>
              {character.origin.name}
            </li>
          </ul>
        </>
      )}
    </div>
  );
}
