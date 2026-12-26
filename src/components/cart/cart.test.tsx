import { fireEvent, render, screen, within } from '@testing-library/react';
import { useCartItems, useSelectTotalCount, useSelectTotalPrice } from '../../store/selectors';
import { useMiniShopStore, type MiniShopStoreType } from '../../store/store';
import { Cart } from './cart';
import { mockProducts } from '../../mocks';
import styles from './cart.module.css';

vi.mock('./cart.module.css', () => ({
  default: {
    cart_open: 'cart_open',
    cart_closed: 'cart_closed',
  },
}));

vi.mock('../../assets/icons/bag.svg?react', () => ({
  default: () => <svg data-testid="bag-icon" />,
}));

vi.mock('../../assets/icons/open.svg?react', () => ({
  default: () => <svg data-testid="open-icon" />,
}));

vi.mock('../../store/store', () => ({
  useMiniShopStore: vi.fn(),
}));

vi.mock('../../store/selectors', () => ({
  useCartItems: vi.fn(),
  useSelectTotalCount: vi.fn(),
  useSelectTotalPrice: vi.fn(),
}));

const mockSetItemQuantity = vi.fn();
const mockClearCart = vi.fn();

const mockState: Partial<MiniShopStoreType> = {
  setItemQuantity: mockSetItemQuantity,
  clearCart: mockClearCart,
};

const mockItems = [
  {
    product: mockProducts[0],
    quantity: 2,
  },
  {
    product: mockProducts[1],
    quantity: 1,
  },
];

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(useMiniShopStore).mockImplementation((selector) =>
    selector(mockState as MiniShopStoreType),
  );
  vi.mocked(useCartItems).mockReturnValue(mockItems);
  vi.mocked(useSelectTotalCount).mockReturnValue(3);
  vi.mocked(useSelectTotalPrice).mockReturnValue(250);
});

it('renders cart items, total count, and formatted total price', () => {
  render(<Cart />);

  expect(screen.getByText('Coastal Mug')).toBeInTheDocument();
  expect(screen.getByText('Sand Bowl')).toBeInTheDocument();
  expect(screen.getByText('3 items')).toBeInTheDocument();
  expect(screen.getByText('$250.00')).toBeInTheDocument();
});

it('calls clearCart when "Clear cart" button is clicked', () => {
  render(<Cart />);

  const clearBtn = screen.getByRole('button', { name: 'Clear cart' });
  fireEvent.click(clearBtn);

  expect(mockClearCart).toHaveBeenCalledTimes(1);
});

it('hides "Clear cart" button when totalItems is 0', () => {
  vi.mocked(useCartItems).mockReturnValue([]);
  vi.mocked(useSelectTotalCount).mockReturnValue(0);
  vi.mocked(useSelectTotalPrice).mockReturnValue(0);

  render(<Cart />);

  expect(screen.queryByRole('button', { name: 'Clear cart' })).not.toBeInTheDocument();
  expect(screen.getByText('$0.00')).toBeInTheDocument();
});

it('renders unit price and subtotal for each cart item', () => {
  render(<Cart />);

  const listItems = screen.getAllByRole('listitem');
  expect(listItems).toHaveLength(2);

  const firstItem = within(listItems[0]);
  expect(firstItem.getByRole('heading', { name: mockProducts[0].title })).toBeInTheDocument();
  expect(firstItem.getByText(`$${mockProducts[0].price} each`)).toBeInTheDocument();
  expect(firstItem.getByText(`$${(mockProducts[0].price * 2).toFixed(2)}`)).toBeInTheDocument();

  const secondItem = within(listItems[1]);
  expect(secondItem.getByRole('heading', { name: mockProducts[1].title })).toBeInTheDocument();
  expect(secondItem.getByText(`$${mockProducts[1].price} each`)).toBeInTheDocument();
  expect(secondItem.getByText(`$${(mockProducts[1].price * 1).toFixed(2)}`)).toBeInTheDocument();
});

it('calls setItemQuantity with 0 when "Remove" button is clicked', () => {
  render(<Cart />);

  const listItems = screen.getAllByRole('listitem');
  const firstItem = within(listItems[0]);

  const removeBtn = firstItem.getByRole('button', { name: 'Remove' });
  fireEvent.click(removeBtn);

  expect(mockSetItemQuantity).toHaveBeenCalledTimes(1);
  expect(mockSetItemQuantity).toHaveBeenCalledWith(mockProducts[0].id, 0);
});

it('toggles between open and closed states when close and view buttons are clicked', () => {
  const { container } = render(<Cart />);
  const cartWrapper = container.firstChild as HTMLElement;

  expect(cartWrapper.className).toContain(styles.cart_open);

  fireEvent.click(screen.getByRole('button', { name: '✕', hidden: true }));
  expect(cartWrapper.className).toContain(styles.cart_closed);

  fireEvent.click(screen.getByRole('button', { name: /View cart/iu, hidden: true }));
  expect(cartWrapper.className).toContain(styles.cart_open);
});
