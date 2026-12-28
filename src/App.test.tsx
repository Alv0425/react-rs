import { screen, waitFor } from '@testing-library/react';
import { fetchProducts } from './data/fetch-products';
import { renderWithRouter } from './utils/test-utils';

function cssModuleMock() {
  return {
    default: new Proxy(
      {},
      {
        get: (_target, prop) => String(prop),
      },
    ),
  };
}

vi.mock('./main.css', () => ({}));
vi.mock('./components/header/header.module.css', () => cssModuleMock());
vi.mock('./components/catalog/catalog.module.css', () => cssModuleMock());
vi.mock('./components/cart/cart.module.css', () => cssModuleMock());

vi.mock('./data/fetch-products', () => ({
  fetchProducts: vi.fn().mockResolvedValue({}),
}));

describe('App', () => {
  it('renders the starting heading', async () => {
    renderWithRouter();

    expect(await screen.findByRole('heading', { name: /Mini shop/iu })).toBeInTheDocument();

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalled();
    });
  });
});
