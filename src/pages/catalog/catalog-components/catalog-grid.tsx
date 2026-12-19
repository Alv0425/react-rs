import type { CharacterInfo } from '../../../types/api-types';
import { CharacterCard } from './character-card';
import styles from '../character-catalog.module.css';

interface CharacterGridProps {
  characters: CharacterInfo[];
}

export const CatalogGrid = ({ characters }: CharacterGridProps) => {
  if (characters.length === 0) {
    return <div className={styles.catalog__empty}>Nothing found...</div>;
  }

  return (
    <div className={styles.catalog__grid}>
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};
