import { useMiniShopStore, useItemQuantity } from '../../store/store';
import type { IProductInfo } from '../../types/products-types';
import { ProductImage } from './product-card-image';
import styles from './product-card.module.css';

export function ProductCard({ product }: { product: IProductInfo }) {
  const quantity = useItemQuantity(product.id);
  const addItem = useMiniShopStore((state) => state.addItem);
  const setQuantity = useMiniShopStore((state) => state.setItemQuantity);
  return (
    <article className={styles.productCard}>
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
        {quantity > 0 && (
          <div className={styles.productCard__controls}>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity - 1)}
              className={styles.productCard__quantityBtn}
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity + 1)}
              className={styles.productCard__quantityBtn}
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
