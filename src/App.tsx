import { useEffect } from 'react';
import { Header } from './components/header/header';
import './main.css';
import { useMiniShopStore } from './store/store';
import { Catalog } from './components/catalog/catalog-grid';
import { Cart } from './components/cart/cart';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  const setProducts = useMiniShopStore((state) => state.setProducts);

  useEffect(() => {
    setProducts();
  }, [setProducts]);
  return (
    <>
      <Header />
      <main>
        <Catalog />
        <aside>
          <Cart />
        </aside>
      </main>
    </>
  );
}
