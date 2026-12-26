import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('switches theme and saves it to localStorage', async () => {
    const { container } = render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    const wrapper = container.querySelector('.app__wrapper');

    expect(wrapper).toHaveAttribute('data-theme', 'light');

    const themeButton = screen.getByRole('button', { name: 'theme-toggler' });
    fireEvent.click(themeButton);

    expect(wrapper).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('alv_0425_mini_shop_theme')).toBe(JSON.stringify('dark'));

    await waitFor(() => {
      expect(fetchProducts).toHaveBeenCalled();
    });
  });
});
