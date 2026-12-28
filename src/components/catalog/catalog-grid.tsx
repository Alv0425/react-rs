import { useProducts } from '../../store/selectors';
import { useMiniShopStore } from '../../store/store';
import styles from './catalog.module.css';
import { ProductCard } from './product-card';

export function Catalog() {
  const products = useProducts();
  const isLoading = useMiniShopStore((state) => state.isLoading);
  const error = useMiniShopStore((state) => state.error);
  return (
    <section className={styles.catalog}>
      {isLoading && !error && <output>Loading...</output>}
      {error && !isLoading && <div role="alert">{error}</div>}
      {!error &&
        !isLoading &&
        Object.entries(products).map(([key, product]) => (
          <ProductCard key={key} product={product} />
        ))}
    </section>
  );
}
