import { useState } from 'react';
import type { CharacterInfo } from '../../types/api-types';
import styles from './image.module.css';

export function CharacterImage({
  character,
  className,
}: {
  character: CharacterInfo;
  className: string;
}) {
  const [status, setStatus] = useState('loading');

  return (
    <div className={className}>
      {status === 'loading' && (
        <div className={styles.image__loading}>
          <span className={styles.image__spinner} />
        </div>
      )}

      {status === 'error' && <div className={styles.image__error} />}

      {status !== 'error' && (
        <img
          src={character.image}
          alt={character.name}
          crossOrigin="anonymous"
          className={`${className} ${status === 'loading' ? styles.hidden : ''}`}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  );
}
