import { beforeEach, describe, expect, it } from 'vitest';
import { useMiniShopStore, type MiniShopStoreType } from './store';
import { selectTotalCount, selectTotalPrice } from './selectors';

const STORAGE_CART_KEY = 'state_management_key_Alv0425';

beforeEach(() => {
  localStorage.clear();
  useMiniShopStore.setState({ products: {}, cart: {} });
});

describe('MiniShopStore persistence rehydration', () => {
  it('rehydrates valid cart entries from { cart } and removes invalid ones', async () => {
    localStorage.setItem(
      STORAGE_CART_KEY,
      JSON.stringify({
        state: {
          cart: {
            '1': 1,
            '2': 2,
            '0': 5,
            '-1': 1,
            '3': 0,
            '4': -4,
            '5': 2.5,
            df: 1,
          },
        },
        version: 0,
      }),
    );

    await useMiniShopStore.persist.rehydrate();

    expect(useMiniShopStore.getState().cart).toEqual({
      1: 1,
      2: 2,
    });
  });

  it('pass empty cart object when persisted state doesnt have a cart property', async () => {
    localStorage.setItem(
      STORAGE_CART_KEY,
      JSON.stringify({
        state: { fhfgfg: 123 },
        version: 0,
      }),
    );

    await useMiniShopStore.persist.rehydrate();

    expect(useMiniShopStore.getState().cart).toEqual({});
  });
});

describe('addItem', () => {
  it('adds a new item and increments existing ones', () => {
    const { addItem } = useMiniShopStore.getState();
    addItem(1);
    expect(useMiniShopStore.getState().cart).toEqual({ 1: 1 });
    addItem(1);
    addItem(2);
    expect(useMiniShopStore.getState().cart).toEqual({ 1: 2, 2: 1 });
  });
});

describe('setItemQuantity', () => {
  it('sets valid quantities', () => {
    const { setItemQuantity } = useMiniShopStore.getState();
    setItemQuantity(1, 5);
    expect(useMiniShopStore.getState().cart).toEqual({ 1: 5 });
    setItemQuantity(1, 2);
    expect(useMiniShopStore.getState().cart).toEqual({ 1: 2 });
  });

  it('removes the item when quantity is 0 or negative int', () => {
    useMiniShopStore.setState({ cart: { 1: 1, 2: 1 } });
    const { setItemQuantity } = useMiniShopStore.getState();
    setItemQuantity(1, 0);
    expect(useMiniShopStore.getState().cart).toEqual({ 2: 1 });
    setItemQuantity(2, -1);
    expect(useMiniShopStore.getState().cart).toEqual({});
  });

  it('leaves the cart unchanged for invalid quantity', () => {
    const initialCart = { 1: 2 };
    useMiniShopStore.setState({ cart: initialCart });
    const { setItemQuantity } = useMiniShopStore.getState();
    setItemQuantity(1, Number.NaN);
    expect(useMiniShopStore.getState().cart).toBe(initialCart);
    setItemQuantity(1, 1.5);
    expect(useMiniShopStore.getState().cart).toBe(initialCart);
    setItemQuantity(1, Number.POSITIVE_INFINITY);
    expect(useMiniShopStore.getState().cart).toBe(initialCart);
  });
});

describe('clearCart', () => {
  it('removes all items from the cart', () => {
    useMiniShopStore.setState({ cart: { 1: 2, 2: 5 } });
    useMiniShopStore.getState().clearCart();
    expect(useMiniShopStore.getState().cart).toEqual({});
  });
});

const mockState: MiniShopStoreType = {
  ...useMiniShopStore.getInitialState(),
  products: {
    1: {
      id: 1,
      title: 'sfd',
      description: 'sdf',
      price: 100,
      imgURL: '/1.webp',
    },
    2: {
      id: 2,
      title: 'dgs',
      description: 'dsgdfg',
      price: 50,
      imgURL: '/2.webp',
    },
  },
  cart: {
    1: 2,
    2: 3,
  },
};

describe('selectTotalPrice', () => {
  it('returns total price', () => {
    expect(selectTotalPrice(mockState)).toBe(350);
  });
});

describe('selectTotalCount', () => {
  it('returns total count', () => {
    expect(selectTotalCount(mockState)).toBe(5);
  });
});
