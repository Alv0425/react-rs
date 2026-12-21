import type { CharacterInfo } from '../../../types/api-types';
import { CharacterCard } from './character-card';
import styles from '../character-catalog.module.css';
import { useNavigation } from 'react-router-dom';

interface CharacterGridProps {
  characters: CharacterInfo[];
}

export const CatalogGrid = ({ characters }: CharacterGridProps) => {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';

  return (
    <div className={styles.catalog__grid}>
      {isLoading && (
        <div className={styles.catalog__loader}>
          <span className={styles.spinner}></span>
        </div>
      )}
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
};
