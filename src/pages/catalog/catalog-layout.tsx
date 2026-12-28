import { Cart } from '../../components/cart/cart';
import { Catalog } from '../../components/catalog/catalog-grid';

export function CatalogLayout() {
  return (
    <>
      <Catalog />
      <aside>
        <Cart />
      </aside>
    </>
  );
}
