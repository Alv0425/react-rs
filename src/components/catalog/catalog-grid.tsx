import { useProducts } from '../../store/selectors';
import styles from './catalog.module.css';
import { ProductCard } from './product-card';

export function Catalog() {
  const products = useProducts();
  return (
    <section className={styles.catalog}>
      {Object.entries(products).map(([key, product]) => (
        <ProductCard key={key} product={product} />
      ))}
    </section>
  );
}
