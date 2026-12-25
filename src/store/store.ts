import { create } from 'zustand';
import type {
  CartDict,
  ICartActions,
  ICatalogActions,
  IShopState,
  ProductsDict,
} from '../types/state-types';
import { persist } from 'zustand/middleware';
import { hasCartProp, isProducts, sanitizeCart } from '../types/type-guards';
import { fetchProducts } from '../data/fetch-products';

export type MiniShopStoreType = IShopState & ICatalogActions & ICartActions;

const STORAGE_CART_KEY = 'state_management_key_Alv0425';

const emptyProducts = {} as ProductsDict;
const emptyCart = {} as CartDict;

export const useMiniShopStore = create<MiniShopStoreType>()(
  persist(
    (set) => ({
      products: emptyProducts,
      cart: emptyCart,
      setProducts: async () => {
        const products = await fetchProducts();
        if (isProducts(products)) {
          set({ products: products });
        }
      },
      addItem: (id) =>
        set((state) => ({
          cart: {
            ...state.cart,
            [id]: (state.cart[id] ?? 0) + 1,
          },
        })),
      setItemQuantity: (id, quantity) =>
        set((state) => {
          if (!Number.isInteger(quantity)) {
            return state;
          }
          const nextCart = { ...state.cart };
          if (quantity <= 0) {
            delete nextCart[id];
          } else {
            nextCart[id] = quantity;
          }
          return { cart: nextCart };
        }),
      clearCart: () => {
        set({ cart: emptyCart });
      },
    }),
    {
      name: STORAGE_CART_KEY,
      partialize: (state) => ({ cart: state.cart }),
      merge: (persistedState, currentState) => {
        return {
          ...currentState,
          cart: hasCartProp(persistedState) ? sanitizeCart(persistedState?.cart) : emptyCart,
        };
      },
    },
  ),
);

export const selectTotalCount = (state: MiniShopStoreType): number =>
  Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);

export const selectTotalPrice = (state: MiniShopStoreType): number =>
  Object.entries(state.cart).reduce((sum, [id, quantity]) => {
    const product = state.products[id];
    return product ? sum + product.price * quantity : sum;
  }, 0);

export const useItemQuantity = (productId: number): number =>
  useMiniShopStore((state) => state.cart[productId] ?? 0);

export const useProducts = (): ProductsDict => useMiniShopStore((state) => state.products);
