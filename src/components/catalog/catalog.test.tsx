import { fireEvent, render, screen } from '@testing-library/react';
import { mockProducts } from '../../mocks';
import { useMiniShopStore, type MiniShopStoreType } from '../../store/store';
import { Catalog } from './catalog-grid';
import { useItemQuantity, useProducts } from '../../store/selectors';

vi.mock('../../store/store', () => ({
  useMiniShopStore: vi.fn(),
}));

vi.mock('../../store/selectors', () => ({
  useProducts: vi.fn(),
  useItemQuantity: vi.fn(),
}));

const mockAddItem = vi.fn();
const mockSetItemQuantity = vi.fn();

const setMockStore = (state: Partial<MiniShopStoreType>) => {
  vi.mocked(useMiniShopStore).mockImplementation((selector) =>
    selector({
      isLoading: false,
      error: null,
      addItem: mockAddItem,
      setItemQuantity: mockSetItemQuantity,
      ...state,
    } as MiniShopStoreType),
  );
};

const sampleProducts = {
  1: mockProducts[0],
  2: mockProducts[1],
};

beforeEach(() => {
  vi.clearAllMocks();
  setMockStore({});
  vi.mocked(useProducts).mockReturnValue(sampleProducts);
  vi.mocked(useItemQuantity).mockReturnValue(0);
});

it('renders a ProductCard for each product when loaded', () => {
  render(<Catalog />);

  const cards = screen.getAllByTestId('product-card');
  expect(cards).toHaveLength(2);
  expect(screen.getByText('Coastal Mug')).toBeInTheDocument();
  expect(screen.getByText('Sand Bowl')).toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('renders loading indicator when isLoading is true and there is no error', () => {
  setMockStore({ isLoading: true, error: null });

  render(<Catalog />);

  expect(screen.getByRole('status')).toHaveTextContent('Loading...');
  expect(screen.queryAllByTestId('product-card')).toHaveLength(0);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('renders error alert when error is present and isLoading is false', () => {
  setMockStore({ isLoading: false, error: 'Failed to load products' });

  render(<Catalog />);

  expect(screen.getByRole('alert')).toHaveTextContent('Failed to load products');
  expect(screen.queryAllByTestId('product-card')).toHaveLength(0);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it('renders an empty section when products list is empty', () => {
  vi.mocked(useProducts).mockReturnValue({});

  render(<Catalog />);

  expect(screen.queryAllByTestId('product-card')).toHaveLength(0);
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('calls addItem with product id when "+ Add" button is clicked on a product card', () => {
  render(<Catalog />);

  const addButtons = screen.getAllByRole('button', { name: '+ Add' });
  expect(addButtons).toHaveLength(2);

  fireEvent.click(addButtons[0]);

  expect(mockAddItem).toHaveBeenCalledTimes(1);
  expect(mockAddItem).toHaveBeenCalledWith(mockProducts[0].id);
});

it('calls setItemQuantity when "+" and "-" controls are clicked for an item in cart', () => {
  vi.mocked(useItemQuantity).mockImplementation((id) => (id === 1 ? 2 : 0));

  render(<Catalog />);

  expect(screen.getByText('2')).toBeInTheDocument();
  expect(screen.getAllByRole('button', { name: '+ Add' })).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: '+' }));
  expect(mockSetItemQuantity).toHaveBeenCalledWith(mockProducts[0].id, 3);

  fireEvent.click(screen.getByRole('button', { name: '-' }));
  expect(mockSetItemQuantity).toHaveBeenCalledWith(mockProducts[0].id, 1);
  expect(mockSetItemQuantity).toHaveBeenCalledTimes(2);
});
