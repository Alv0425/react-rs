import { beforeEach, describe, expect, it } from 'vitest';
import { MiniShopStore, selectTotalCount, selectTotalPrice, type MiniShopStoreType } from './store';

const STORAGE_CART_KEY = 'state_management_key_Alv0425';

beforeEach(() => {
  localStorage.clear();
  MiniShopStore.setState({ products: {}, cart: {} });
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

    await MiniShopStore.persist.rehydrate();

    expect(MiniShopStore.getState().cart).toEqual({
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

    await MiniShopStore.persist.rehydrate();

    expect(MiniShopStore.getState().cart).toEqual({});
  });
});

describe('addItem', () => {
  it('adds a new item and increments existing ones', () => {
    const { addItem } = MiniShopStore.getState();
    addItem(1);
    expect(MiniShopStore.getState().cart).toEqual({ 1: 1 });
    addItem(1);
    addItem(2);
    expect(MiniShopStore.getState().cart).toEqual({ 1: 2, 2: 1 });
  });
});

describe('setItemQuantity', () => {
  it('sets valid quantities', () => {
    const { setItemQuantity } = MiniShopStore.getState();
    setItemQuantity(1, 5);
    expect(MiniShopStore.getState().cart).toEqual({ 1: 5 });
    setItemQuantity(1, 2);
    expect(MiniShopStore.getState().cart).toEqual({ 1: 2 });
  });

  it('removes the item when quantity is 0 or negative int', () => {
    MiniShopStore.setState({ cart: { 1: 1, 2: 1 } });
    const { setItemQuantity } = MiniShopStore.getState();
    setItemQuantity(1, 0);
    expect(MiniShopStore.getState().cart).toEqual({ 2: 1 });
    setItemQuantity(2, -1);
    expect(MiniShopStore.getState().cart).toEqual({});
  });

  it('leaves the cart unchanged for invalid quantity', () => {
    const initialCart = { 1: 2 };
    MiniShopStore.setState({ cart: initialCart });
    const { setItemQuantity } = MiniShopStore.getState();
    setItemQuantity(1, Number.NaN);
    expect(MiniShopStore.getState().cart).toBe(initialCart);
    setItemQuantity(1, 1.5);
    expect(MiniShopStore.getState().cart).toBe(initialCart);
    setItemQuantity(1, Number.POSITIVE_INFINITY);
    expect(MiniShopStore.getState().cart).toBe(initialCart);
  });
});

describe('clearCart', () => {
  it('removes all items from the cart', () => {
    MiniShopStore.setState({ cart: { 1: 2, 2: 5 } });
    MiniShopStore.getState().clearCart();
    expect(MiniShopStore.getState().cart).toEqual({});
  });
});

const mockState: MiniShopStoreType = {
  ...MiniShopStore.getInitialState(),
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
