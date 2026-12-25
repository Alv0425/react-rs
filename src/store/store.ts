import { create } from 'zustand';
import type {
  CartDict,
  ICartActions,
  ICatalogActions,
  IErrorResponse,
  IShopState,
  ProductsDict,
} from '../types/state-types';
import { persist } from 'zustand/middleware';
import { isProducts, isProductsArray, sanitizeCart } from '../types/type-guards';

type MiniShopStoreType = IShopState & ICatalogActions & ICartActions;

const STORAGE_CART_KEY = 'state_management_key_Alv0425';

const fetchProducts = async () => {
  try {
    const response = await fetch('/products.json');
    if (!response.ok) {
      return { error: `Error: ${response.status}` } as IErrorResponse;
    }
    const data: unknown = await response.json();

    if (!isProductsArray(data)) return { error: 'Error: invalid response' } as IErrorResponse;

    const productsMap: ProductsDict = {};
    for (const item of data) {
      productsMap[item.id] = item;
    }
    return productsMap;
  } catch {
    return { error: 'Error' } as IErrorResponse;
  }
};

const emptyProducts = {} as ProductsDict;
const emptyCart = {} as CartDict;

export const MiniShopStore = create<MiniShopStoreType>()(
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
        const data = persistedState as MiniShopStoreType | undefined;
        return {
          ...currentState,
          cart: sanitizeCart(data?.cart),
        };
      },
    },
  ),
);
