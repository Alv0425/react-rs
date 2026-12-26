import { useMemo } from 'react';
import { useMiniShopStore, type MiniShopStoreType } from './store';
import type { IProductInfo } from '../types/products-types';
import type { ProductsDict } from '../types/state-types';

export const selectTotalCount = (state: MiniShopStoreType): number =>
  Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);

export const selectTotalPrice = (state: MiniShopStoreType): number =>
  Object.entries(state.cart).reduce((sum, [id, quantity]) => {
    const product = state.products[id];
    return product ? sum + product.price * quantity : sum;
  }, 0);

export const useSelectTotalCount = () => selectTotalCount(useMiniShopStore());
export const useSelectTotalPrice = () => selectTotalPrice(useMiniShopStore());

export const useItemQuantity = (productId: number): number =>
  useMiniShopStore((state) => state.cart[productId] ?? 0);

export const useProducts = (): ProductsDict => useMiniShopStore((state) => state.products);

interface ICartItem {
  product: IProductInfo;
  quantity: number;
}

export const useCartItems = (): ICartItem[] => {
  const cart = useMiniShopStore((state) => state.cart);
  const products = useMiniShopStore((state) => state.products);

  return useMemo(
    () =>
      Object.entries(cart)
        .map(([id, quantity]) => {
          const product = products[Number(id)];
          if (!product) return null;
          return { product, quantity };
        })
        .filter((item): item is ICartItem => item !== null),
    [cart, products],
  );
};
