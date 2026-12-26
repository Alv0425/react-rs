import { create } from 'zustand';
import type {
  CartDict,
  ICartActions,
  ICatalogActions,
  IShopState,
  ProductsDict,
} from '../types/state-types';
import { persist } from 'zustand/middleware';
import { hasCartProp, isErrorResponse, isProducts, sanitizeCart } from '../types/type-guards';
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
      isLoading: false,
      error: null,
      setProducts: async () => {
        set({ isLoading: true, error: null });
        const products = await fetchProducts();
        if (isProducts(products)) {
          set({ products: products, error: null, isLoading: false });
        }
        if (isErrorResponse(products)) {
          set({ error: products.error, isLoading: false });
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
