import { useMiniShopStore, type MiniShopStoreType } from '../../store/store';
import { QuantityControls } from './quantity-controls';
import { fireEvent, render, screen } from '@testing-library/react';

vi.mock('../../store/store', () => ({
  useMiniShopStore: vi.fn(),
}));

const mockSetItemQuantity = vi.fn();

const mockState: Partial<MiniShopStoreType> = {
  setItemQuantity: mockSetItemQuantity,
};

describe('QuantityControls', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useMiniShopStore).mockImplementation((selector) =>
      selector(mockState as MiniShopStoreType),
    );
  });

  it('renders the current quantity and control buttons', () => {
    render(<QuantityControls productId={1} quantity={3} />);

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '-' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
  });

  it('calls setItemQuantity with decremented value when "-" is clicked', () => {
    render(<QuantityControls productId={1} quantity={3} />);

    fireEvent.click(screen.getByRole('button', { name: '-' }));

    expect(mockSetItemQuantity).toHaveBeenCalledTimes(1);
    expect(mockSetItemQuantity).toHaveBeenCalledWith(1, 2);
  });

  it('calls setItemQuantity with incremented value when "+" is clicked', () => {
    render(<QuantityControls productId={1} quantity={3} />);

    fireEvent.click(screen.getByRole('button', { name: '+' }));

    expect(mockSetItemQuantity).toHaveBeenCalledTimes(1);
    expect(mockSetItemQuantity).toHaveBeenCalledWith(1, 4);
  });
});
