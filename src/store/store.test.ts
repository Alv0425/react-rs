import { beforeEach, describe, expect, it } from 'vitest';
import { MiniShopStore } from './store';

const STORAGE_CART_KEY = 'state_management_key_Alv0425';

describe('MiniShopStore persistence rehydration', () => {
  beforeEach(() => {
    localStorage.clear();
    MiniShopStore.setState({ products: {}, cart: {} });
  });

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
