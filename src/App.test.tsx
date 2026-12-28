import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from './theme-context/theme-context';
import { fetchProducts } from './data/fetch-products';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './router/router';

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

function renderWithRouter(initialEntries = ['/']) {
  const testRouter = createMemoryRouter(routes, { initialEntries });

  return render(
    <ThemeProvider>
      <RouterProvider router={testRouter} />
    </ThemeProvider>,
  );
}

describe('App', () => {
  it('renders the starting heading', async () => {
    renderWithRouter();

    expect(await screen.findByRole('heading', { name: /Mini shop/iu })).toBeInTheDocument();

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalled();
    });
  });
});

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('switches theme and saves it to localStorage', async () => {
    const { container } = renderWithRouter();

    const themeButton = await screen.findByRole('button', { name: 'theme-toggler' });
    const wrapper = container.querySelector('.app__wrapper');

    expect(wrapper).toHaveAttribute('data-theme', 'light');

    fireEvent.click(themeButton);

    expect(wrapper).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('alv_0425_mini_shop_theme')).toBe(JSON.stringify('dark'));

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalled();
    });
  });
});
