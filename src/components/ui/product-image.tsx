import { useState } from 'react';
import styles from './image.module.css';
import type { IProductInfo } from '../../types/products-types';

export function ProductImage({ product, className }: { product: IProductInfo; className: string }) {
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
          src={`${import.meta.env.BASE_URL}${product.imgURL}`}
          alt={product.title}
          className={`${className} ${status === 'loading' ? styles.hidden : ''}`}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('error')}
        />
      )}
    </div>
  );
}
