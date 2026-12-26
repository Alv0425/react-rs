import { render, screen, waitFor } from '@testing-library/react';
import { App } from './App';
import { ThemeProvider } from './theme-context/theme-context';
import { fetchProducts } from './data/fetch-products';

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
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );
    expect(screen.getByRole('heading', { name: /Mini shop/iu })).toBeInTheDocument();

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalled();
    });
  });
});
