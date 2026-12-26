import { useItemQuantity } from '../../store/selectors';
import { useMiniShopStore } from '../../store/store';
import type { IProductInfo } from '../../types/products-types';
import { QuantityControls } from '../ui/quantity-controls';
import { ProductImage } from '../ui/product-image';
import styles from './product-card.module.css';

export function ProductCard({ product }: { product: IProductInfo }) {
  const quantity = useItemQuantity(product.id);
  const addItem = useMiniShopStore((state) => state.addItem);
  return (
    <article data-testid="product-card" className={styles.productCard}>
      <ProductImage product={product} className={styles.productCard__image} />
      <h2 className={styles.productCard__title}>{product.title}</h2>
      <p className={styles.productCard__description}>{product.description}</p>
      <div className={styles.productCard__footer}>
        <p className={styles.productCard__price}>${product.price}</p>
        {quantity <= 0 && (
          <button
            type="button"
            onClick={() => addItem(product.id)}
            className={styles.productCard__addBtn}
          >
            + Add
          </button>
        )}
        {quantity > 0 && <QuantityControls productId={product.id} quantity={quantity} />}
      </div>
    </article>
  );
}
