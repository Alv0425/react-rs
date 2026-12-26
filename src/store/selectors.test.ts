import { act, renderHook } from '@testing-library/react';

import {
  selectTotalCount,
  selectTotalPrice,
  useCartItems,
  useItemQuantity,
  useProducts,
  useSelectTotalCount,
  useSelectTotalPrice,
} from './selectors';
import { useMiniShopStore, type MiniShopStoreType } from './store';

beforeEach(() => {
  localStorage.clear();
  useMiniShopStore.setState({
    products: {},
    cart: {},
    isLoading: false,
    error: null,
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

it('useSelectTotalCount and useSelectTotalPrice return totals', () => {
  useMiniShopStore.setState(mockState);

  const { result: countResult } = renderHook(() => useSelectTotalCount());
  const { result: priceResult } = renderHook(() => useSelectTotalPrice());

  expect(countResult.current).toBe(5);
  expect(priceResult.current).toBe(350);
});

it('useItemQuantity returns quantity for existing item and 0 for missing item', () => {
  useMiniShopStore.setState({ cart: { 1: 4 } });

  const { result: existingItem } = renderHook(() => useItemQuantity(1));
  const { result: missingItem } = renderHook(() => useItemQuantity(99));

  expect(existingItem.current).toBe(4);
  expect(missingItem.current).toBe(0);
});

it('useProducts returns products', () => {
  useMiniShopStore.setState(mockState);

  const { result } = renderHook(() => useProducts());
  expect(result.current).toEqual(mockState.products);
});

it('useCartItems returns products in cart and filters out unknown IDs', () => {
  useMiniShopStore.setState({
    products: mockState.products,
    cart: { 1: 2, 999: 1 },
  });

  const { result } = renderHook(() => useCartItems());

  expect(result.current).toEqual([{ product: mockState.products[1], quantity: 2 }]);
});

it('hooks update reactively', () => {
  useMiniShopStore.setState({ products: mockState.products, cart: {} });

  const { result } = renderHook(() => useSelectTotalCount());
  expect(result.current).toBe(0);

  act(() => {
    useMiniShopStore.getState().addItem(1);
    useMiniShopStore.getState().setItemQuantity(1, 3);
    useMiniShopStore.getState().addItem(1);
  });

  expect(result.current).toBe(4);

  act(() => {
    useMiniShopStore.getState().setItemQuantity(1, 0);
  });

  expect(result.current).toBe(0);
});
